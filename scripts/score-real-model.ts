// Turns the real-model test page's download (real-model-results.json, from web/eval.html) into grading files.
// Usage: npx tsx scripts/score-real-model.ts real-model-results.json out-dir [chunks=8]
// Writes out-dir/judge-in-N.json in the format tests/grounding/judge-brief.md grades (with the exact numbered
// sources each question got, rebuilt by the same retrieval), and out-dir/app-refused.json for questions the app
// answered "not covered" without a model call (right for oos, a miss otherwise). Run node scripts/build-team.mjs first.
import fs from 'node:fs';
import path from 'node:path';
import { pick, commonOf, type Kb } from '../web/src/ai/kb';
import { BUDGET } from '../web/src/ai/models';
import { noteMeta } from './kb.mjs';

const [file, out, chunks = '8'] = process.argv.slice(2);
if (!file || !out) { console.error('usage: npx tsx scripts/score-real-model.ts results.json out-dir [chunks]'); process.exit(2); }
const ROOT = path.resolve(import.meta.dirname, '..');
const qs = new Map<string, any>();
for (const f of ['questions.json', 'questions-fresh.json', 'questions-fresh4.json', 'questions-showcase3.json']) for (const q of JSON.parse(fs.readFileSync(path.join(ROOT, 'tests', 'grounding', f), 'utf8'))) qs.set(q.id, q);
const common = commonOf(JSON.parse(fs.readFileSync(path.join(ROOT, 'web', 'public', 'kb', '_common.json'), 'utf8')));
const kbOf = (slug: string): Kb => ({ ...JSON.parse(fs.readFileSync(path.join(ROOT, 'web', 'public', 'kb', `${slug}.json`), 'utf8')), ...common });
const urlOf = (slug: string, note: string) => {
  const f = note.startsWith('_shared/') ? path.join(ROOT, 'knowledge', note) : path.join(ROOT, 'knowledge', slug, note.replace(/^.*\//, ''));
  return fs.existsSync(f) ? noteMeta(fs.readFileSync(f, 'utf8')).url : '';
};
const results: { id: string; tier: string; text: string; grounded?: string; stop: string }[] = JSON.parse(fs.readFileSync(file, 'utf8'));
const items: unknown[] = [], refused: unknown[] = [];
for (const r of results) {
  const q = qs.get(r.id); if (!q) continue;
  const want = [...(q.notes ?? []).filter((n: string) => !n.startsWith('_library/')).map((n: string) => urlOf(q.slug, n)), ...(q.url ? [q.url] : [])].filter(Boolean);
  const p = pick(kbOf(q.slug), q.q, BUDGET.knowledgeChars);
  if (!p) { refused.push({ id: r.id, tier: r.tier, type: q.type, correct: q.type === 'oos' }); continue; }
  items.push({ id: r.id, tier: r.tier, type: q.type, question: q.q, expected_fact: q.fact, expected_source_urls: want, sources_block: p.block, final_answer: r.text, refused: r.grounded === 'not-covered', stop: r.stop });
}
fs.mkdirSync(out, { recursive: true });
const n = Math.max(1, Number(chunks)), size = Math.ceil(items.length / n);
for (let i = 0; i < n; i++) fs.writeFileSync(path.join(out, `judge-in-${i + 1}.json`), JSON.stringify(items.slice(i * size, (i + 1) * size), null, 1));
fs.writeFileSync(path.join(out, 'app-refused.json'), JSON.stringify(refused, null, 1));
console.log(`${items.length} answers to grade in ${n} files, ${refused.length} app refusals (${refused.filter((x: any) => x.correct).length} of them oos)`);
