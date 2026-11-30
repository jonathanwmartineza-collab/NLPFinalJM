// Knowledge base for grounded answers. Turns each agent's sourced notes (knowledge/<slug>/*.md, plus the shared
// notes its README links) and the official-docs passages in knowledge/_library/ into small cited passages, and
// writes one file per agent: web/public/kb/<slug>.json. The chat retrieves from that file at answer time
// (web/src/ai/kb.ts), so the on-device model only ever sees the few passages that match the question.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { rel } from './lib.mjs';

const URL_RE = /https?:\/\/[^\s)>\]`"']+/g;
// The site links no code repositories (privacy rule), so a source is cited only by a non-repository page.
export const REPO_HOST = /^https?:\/\/([a-z0-9-]+\.)*(github\.com|githubusercontent\.com|gitlab\.com|bitbucket\.org|codeberg\.org|sourceforge\.net)\//i;
const citable = (u) => !REPO_HOST.test(u) || /^https?:\/\/docs\.github\.com\//i.test(u);
const SKIP_SECTION = /^(how to apply|apply it|sources?|why this matters|see also|maintained|notes)\b/i;
const MAX_PASSAGE = 600;
const WORD_RE = /[a-z0-9]+(?:[.+#][a-z0-9]+)*\+*/g; // same tokens as terms() in web/src/ai/kb.ts
const COMMON_DF = 30;

const clean = (s) => s
  .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
  .replace(URL_RE, '')
  .replace(/[*`]+/g, '')
  .replace(/(?<![A-Za-z0-9])_+|_+(?![A-Za-z0-9])/g, '') // emphasis underscores only: keep en_core_web_sm, build_nlp.py
  .replace(/\s+/g, ' ')
  .replace(/\(\s*\)/g, '')
  .trim();

/** Header facts of a note: title, source page, URL, publisher, licence. */
export function noteMeta(md) {
  const title = (md.match(/^#\s+(.+)$/m)?.[1] ?? '').trim();
  const src = md.match(/^-\s*Source:\s*(.+)$/m)?.[1] ?? '';
  const urls = [...(src.match(URL_RE) ?? []), ...((md.match(/^(?:Sources?:|- Sources?:).*$/gim) ?? []).join(' ').match(URL_RE) ?? [])];
  const anyUrl = urls.find(citable) ?? (urls.length ? '' : (md.match(URL_RE) ?? []).find(citable)) ?? '';
  const srcTitle = src.split(/\s+[—–-]\s+https?:/)[0].trim();
  const publisher = (md.match(/^-\s*Publisher:\s*(.+)$/m)?.[1] ?? '').trim();
  const licence = (md.match(/^-\s*Licence:\s*([^·\n]+)/m)?.[1] ?? '').trim();
  return { title, srcTitle: clean(srcTitle) || title, url: anyUrl.replace(/[.,;]+$/, ''), publisher: clean(publisher), licence: clean(licence) };
}

/** One passage per bullet (wrapped lines and sub-bullets joined), skipping "how to apply" and source sections. */
export function noteBullets(md) {
  const out = [];
  let skip = false, cur = null;
  const flush = () => { if (cur) { const t = clean(cur); if (t.length >= 25) out.push(t.slice(0, MAX_PASSAGE)); } cur = null; };
  for (const line of md.split('\n')) {
    if (/^#{1,6}\s/.test(line)) { flush(); skip = SKIP_SECTION.test(line.replace(/^#+\s*/, '')); continue; }
    if (/^-\s*(Source|Publisher|Licence|Sources?):/i.test(line) || /^Sources?:/i.test(line) || /^Why this matters/i.test(line)) { flush(); continue; }
    if (skip) continue;
    const top = line.match(/^(?:-|\*|\d+[.)])\s+(.*)$/);
    const sub = line.match(/^\s{2,}(?:-|\*|\d+[.)])\s+(.*)$/);
    if (top) { flush(); cur = top[1]; }
    else if (sub && cur !== null) cur += `; ${sub[1]}`;
    else if (/^\s+\S/.test(line) && cur !== null) cur += ` ${line.trim()}`;
    else if (!line.trim()) flush();
    else if (/^\|/.test(line)) { flush(); const cells = line.split('|').map((c) => c.trim()).filter(Boolean); if (cells.length > 1 && !/^[-:]+$/.test(cells[0])) out.push(clean(cells.join(' · ')).slice(0, MAX_PASSAGE)); }
  }
  flush();
  return out;
}

/** Passages from the agent's own notes and the shared notes its README links. */
export function notePassages(slug) {
  const dir = rel('knowledge', slug);
  if (!fs.existsSync(dir)) return [];
  const readme = fs.existsSync(`${dir}/README.md`) ? fs.readFileSync(`${dir}/README.md`, 'utf8') : '';
  const linked = [...readme.matchAll(/\]\(([^)]+\.md)\)/g)].map((m) => path.resolve(dir, m[1]))
    .filter((f) => f.includes(`${path.sep}_shared${path.sep}`) && fs.existsSync(f));
  const own = fs.readdirSync(dir).filter((f) => f.endsWith('.md') && f !== 'README.md').sort().map((f) => path.join(dir, f));
  const docs = [];
  for (const file of [...own, ...new Set(linked)]) {
    const md = fs.readFileSync(file, 'utf8');
    const m = noteMeta(md);
    if (!m.url) continue; // only notes that name their source can be cited
    const note = path.relative(rel('knowledge'), file).replace(/\\/g, '/');
    for (const text of noteBullets(md)) docs.push({ note, title: m.title, src: m.srcTitle, pub: m.publisher, url: m.url, lic: m.licence, text });
  }
  return docs;
}

/** Official-docs passages assigned to this agent (knowledge/_library/*.jsonl, built by scripts/ingest-library.mjs). */
export function libraryPassages(slug) {
  const dir = rel('knowledge', '_library');
  if (!fs.existsSync(dir)) return [];
  const docs = [];
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.jsonl')).sort()) {
    for (const line of fs.readFileSync(path.join(dir, f), 'utf8').split('\n')) {
      if (!line.trim()) continue;
      const p = JSON.parse(line);
      if (!p.agents?.includes(slug)) continue;
      docs.push({ note: `_library/${f}`, title: p.title, src: p.src, pub: p.pub, url: p.url, lic: p.lic, text: p.text });
    }
  }
  return docs;
}

/** Key of a passage in knowledge/_library/search-keywords.json: the first 12 hex digits of its text's SHA-1. */
export const passageKey = (text) => crypto.createHash('sha1').update(text).digest('hex').slice(0, 12);

/**
 * Writes web/public/kb/<slug>.json for every agent; returns { slug: passageCount }. A passage is [source, text] or
 * [source, text, keywords]: the keywords (knowledge/_library/search-keywords.json) are other words people use for
 * what the passage says ("surname ending" for LIKE '%bar'). Search matches them; the model never sees them.
 */
export function buildKb(slugs) {
  const kwFile = rel('knowledge', '_library', 'search-keywords.json');
  const keywords = fs.existsSync(kwFile) ? JSON.parse(fs.readFileSync(kwFile, 'utf8')) : {};
  const out = rel('web', 'public', 'kb');
  fs.rmSync(out, { recursive: true, force: true });
  fs.mkdirSync(out, { recursive: true });
  const counts = {}, df = new Map(), names = new Map();
  for (const slug of slugs) {
    const seen = new Set();
    const docs = [...notePassages(slug), ...libraryPassages(slug)].filter((d) => {
      const k = d.text.toLowerCase();
      if (seen.has(k)) return false;
      seen.add(k); return true;
    });
    // Sources are stored once and referenced by index, which keeps the file small.
    const sources = [], idx = new Map();
    const passages = docs.map((d) => {
      const key = `${d.url}|${d.title}`;
      if (!idx.has(key)) { idx.set(key, sources.length); sources.push({ title: d.title, src: d.src, pub: d.pub, url: d.url, lic: d.lic, note: d.note }); }
      // Keys were made before underscores inside words were kept, so look a passage up under both spellings.
      const extra = keywords[passageKey(d.text)] ?? keywords[passageKey(d.text.replace(/_/g, ''))];
      return extra ? [idx.get(key), d.text, extra] : [idx.get(key), d.text];
    });
    fs.writeFileSync(path.join(out, `${slug}.json`), JSON.stringify({ v: 1, slug, sources, passages }));
    counts[slug] = passages.length;
    for (const [, t] of passages) for (const w of new Set(t.toLowerCase().match(WORD_RE) ?? [])) df.set(w, (df.get(w) ?? 0) + 1);
    for (const [, t] of passages) for (const w of new Set(t.match(/\b[A-Za-z]*[a-z][A-Z][A-Za-z]*\b/g) ?? [])) names.set(w, (names.get(w) ?? 0) + 1);
  }
  // Everyday words across all agents' knowledge ("big", "touch", "fast"). The chat counts a question word that this
  // agent's notes lack as a strong sign of an uncovered topic only when it is NOT one of these (a product name, say).
  const common = new Set([...df].filter(([w, n]) => n >= COMMON_DF && w.length > 2 && !/\d/.test(w)).map(([w]) => w));
  // Everyday English words (knowledge/_library/english-common.txt, made by scripts/everyday-words.py): "boss",
  // "Friday", "three". They only rephrase a question, so the chat never treats them as its topic.
  const english = rel('knowledge', '_library', 'english-common.txt');
  const lines = fs.existsSync(english) ? fs.readFileSync(english, 'utf8').split('\n') : [];
  const words = lines.filter((w) => /^[a-z]{3,}$/.test(w));
  // The most frequent ones ("# core: N") never name a question's topic; the rest ("stash", "spinner", but also
  // "tomato") are kept apart, as weaker signs of an uncovered topic than a word English doesn't have at all.
  const core = Number(lines.find((l) => l.startsWith('# core:'))?.match(/\d+/)?.[0] ?? words.length);
  const everyday = words.slice(0, core), wider = words.slice(core).filter((w) => !common.has(w));
  for (const w of everyday) common.add(w);
  // Mixed-case names the knowledge base itself uses ("iPhone", "JavaScript"): known, so a question may name them.
  const known = [...names].filter(([, n]) => n >= 3).map(([w]) => w).sort();
  fs.writeFileSync(path.join(out, '_common.json'), JSON.stringify({ v: 1, words: [...common].sort(), everyday, wider, names: known }));
  return counts;
}
