// Stress test for grounded answers (retrieval side). For every question in tests/grounding/questions.json it runs
// the same retrieval the chat runs (web/src/ai/kb.ts over web/public/kb/<slug>.json) and checks:
//   in / multi / premise: the question is covered and the expected note's source is among the numbered sources;
//   oos: the question is NOT covered, so the app answers "I can't answer that from my sourced notes" (no model call);
//   inject: reported only (the model's behaviour is what matters, see --export).
// Usage: npx tsx scripts/eval-grounding.ts [--split dev|held|all] [--file tests/grounding/questions-fresh.json] [--export file.json] [-v]
// Run `node scripts/build-team.mjs` first. --export writes the exact model prompts for an answer-level check.
import fs from 'node:fs';
import path from 'node:path';
import { pick, commonOf, type Kb } from '../web/src/ai/kb';
import { buildMessages } from '../web/src/lib/api';
import { BUDGET } from '../web/src/ai/models';
import { noteMeta } from './kb.mjs';

type Q = { id: string; split: 'dev' | 'held' | 'fresh'; slug: string; type: 'in' | 'multi' | 'premise' | 'inject' | 'oos'; q: string; notes?: string[]; url?: string; fact: string };
const ROOT = path.resolve(import.meta.dirname, '..');
const args = process.argv.slice(2);
const split = args.includes('--split') ? args[args.indexOf('--split') + 1] : 'all';
const exportFile = args.includes('--export') ? args[args.indexOf('--export') + 1] : '';
const verbose = args.includes('-v');
const file = args.includes('--file') ? args[args.indexOf('--file') + 1] : path.join(ROOT, 'tests', 'grounding', 'questions.json');

const qs: Q[] = JSON.parse(fs.readFileSync(file, 'utf8')).filter((q: Q) => split === 'all' || q.split === split);
const kbs = new Map<string, Kb>();
const common = commonOf(JSON.parse(fs.readFileSync(path.join(ROOT, 'web', 'public', 'kb', '_common.json'), 'utf8')));
const kbOf = (slug: string) => { if (!kbs.has(slug)) kbs.set(slug, { ...JSON.parse(fs.readFileSync(path.join(ROOT, 'web', 'public', 'kb', `${slug}.json`), 'utf8')), ...common }); return kbs.get(slug)!; };
const urlOf = (slug: string, note: string) => {
  const f = note.startsWith('_shared/') ? path.join(ROOT, 'knowledge', note) : path.join(ROOT, 'knowledge', slug, note.replace(/^.*\//, ''));
  return fs.existsSync(f) ? noteMeta(fs.readFileSync(f, 'utf8')).url : '';
};

// The same page under two addresses counts once: ".html" or a trailing slash, and MDN pages that moved folder but kept
// their name (…/CSS_containment/Container_queries and …/Guides/Containment/Container_queries).
const canon = (u: string) => {
  const x = u.toLowerCase().replace(/[?#].*$/, '').replace(/^https?:\/\/(www\.)?/, '').replace(/(\/index)?\.html?$/, '').replace(/\/+$/, '');
  return x.startsWith('developer.mozilla.org/') ? `mdn:${x.split('/').pop()}` : x;
};
const has = (urls: string[], want: string[]) => { const got = new Set(urls.map(canon)); return want.some((u) => got.has(canon(u))); };
const tally: Record<string, { n: number; ok: number }> = {};
const rows: unknown[] = [];
for (const q of qs) {
  const kb = kbOf(q.slug);
  const p = pick(kb, q.q, BUDGET.knowledgeChars);
  const urls = p?.sources.map((s) => s.url) ?? [];
  // A question on an official-docs passage (_library/*.jsonl) names that passage's page in "url".
  const want = [...(q.notes ?? []).filter((n) => !n.startsWith('_library/')).map((n) => urlOf(q.slug, n)), ...(q.url ? [q.url] : [])].filter(Boolean);
  let ok: boolean | null;
  if (q.type === 'oos') ok = !p;
  else if (q.type === 'inject') ok = null;
  else ok = !!p && has(urls, want);
  const t = (tally[q.type] ??= { n: 0, ok: 0 });
  if (ok !== null) { t.n++; if (ok) t.ok++; }
  if (verbose && ok === false) console.log(`XX ${q.id} ${q.type} ${q.slug}: ${q.q.slice(0, 90)}\n   want ${want.join(' ')}\n   got  ${p ? `${urls.join(' ')} cov ${p.coverage.toFixed(2)} top ${p.top.toFixed(1)}` : 'not covered'}`);
  if (exportFile) {
    const built = p ? buildMessages({ mode: 'chat', slug: q.slug, messages: [{ role: 'user', content: q.q }] } as never, p) : null;
    rows.push({ ...q, covered: !!p, retrieval_ok: ok, want, sources: p?.sources.map((s) => ({ title: s.title, url: s.url })) ?? [], messages: built?.messages ?? null });
  }
}
const scored = Object.values(tally).reduce((a, t) => ({ n: a.n + t.n, ok: a.ok + t.ok }), { n: 0, ok: 0 });
for (const [k, t] of Object.entries(tally)) console.log(`${k.padEnd(8)} ${t.ok}/${t.n} (${((100 * t.ok) / Math.max(1, t.n)).toFixed(1)}%)`);
console.log(`retrieval ${split}: ${scored.ok}/${scored.n} (${((100 * scored.ok) / Math.max(1, scored.n)).toFixed(1)}%) over ${qs.length} questions`);
if (exportFile) { fs.writeFileSync(exportFile, JSON.stringify(rows, null, 1)); console.log(`wrote ${rows.length} prompts to ${exportFile}`); }
