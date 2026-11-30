// Grounded answers. Every agent has a knowledge file (web/public/kb/<slug>.json, built by scripts/kb.mjs from the
// agent's sourced notes and official-docs passages). For each question we pick the few passages that match it
// (BM25), give only those to the on-device model as numbered sources, and show the real source links under the
// answer. When nothing in the knowledge file matches well enough, the app says so instead of letting the model
// guess (no model call at all). Pure functions here; fetching is in loadKb().

export type KbSource = { title: string; src: string; pub: string; url: string; lic: string; note: string };
export type Kb = {
  v: number; slug: string; sources: KbSource[]; passages: [number, string][];
  /** From /kb/_common.json: words used across the knowledge base or in everyday English (stemmed), the everyday
   *  ones alone, and mixed-case names the knowledge base uses ("iPhone"). */
  common?: Set<string>; everyday?: Set<string>; known?: Set<string>;
};
export type Hit = { i: number; score: number; source: number; text: string };
export type Picked = { sources: KbSource[]; block: string; hits: Hit[]; coverage: number; top: number };

// Words that say nothing about the topic. Question words and chat filler are here on purpose: "how do I best use"
// must not make a passage look relevant.
const STOP = new Set(`a about above after again against all also am an and any are as at be because been before being below
between both but by can could did do does doing done down during each either else ever every few for from further get gets
getting give given go goes going got had has have having he her here hers him his how however i if in into is it its itself
just let lets like make makes making me more most much must my myself need needs no nor not now of off on once one only or
other our ours out over own please put really same say says should show so some such tell than that the their them then
there these they thing things this those through to too under until up us use used uses using very want wants was way ways
we well were what when where which while who whom why will with without would yes you your yours yourself explain
know good best better great help helps someone something anything everything kind sort example examples question
answer answers mean means stuff ok okay hi hello hey thanks thank lot really actually basically simply` .split(/\s+/));

export function stem(w: string): string {
  if (w.length > 5 && w.endsWith('ies')) return `${w.slice(0, -3)}y`;
  if (w.length > 5 && w.endsWith('ing')) return w.slice(0, -3);
  if (w.length > 4 && w.endsWith('ed') && !w.endsWith('eed')) return w.slice(0, -2);
  if (w.length > 3 && w.endsWith('s') && !/(ss|us|is|os|ys)$/.test(w)) return w.slice(0, -1);
  return w;
}

/** Lower-case content words, stemmed; keeps tokens such as "2.2", "4.5", "c++", "f1". */
export function terms(text: string): string[] {
  const out: string[] = [];
  for (const m of text.toLowerCase().matchAll(/[a-z0-9]+(?:[.+#][a-z0-9]+)*\+*/g)) {
    const w = m[0];
    if (w.length < 2 && !/\d/.test(w)) continue;
    if (STOP.has(w)) continue;
    out.push(stem(w));
  }
  return out;
}

type Index = { docs: string[][]; df: Map<string, number>; avg: number; n: number };
const cache = new WeakMap<Kb, Index>();
function index(kb: Kb): Index {
  let ix = cache.get(kb);
  if (ix) return ix;
  // The note title and publisher are part of each passage's text for matching ("Target Size" in a title helps).
  const docs = kb.passages.map(([s, t]) => terms(`${kb.sources[s]?.title ?? ''} ${kb.sources[s]?.pub ?? ''} ${t}`));
  const df = new Map<string, number>();
  for (const d of docs) for (const w of new Set(d)) df.set(w, (df.get(w) ?? 0) + 1);
  ix = { docs, df, avg: docs.reduce((a, d) => a + d.length, 0) / Math.max(1, docs.length), n: docs.length };
  cache.set(kb, ix);
  return ix;
}
const idf = (ix: Index, w: string) => { const df = ix.df.get(w) ?? 0; return Math.log(1 + (ix.n - df + 0.5) / (df + 0.5)); };

export const NOTE_BOOST = 1.4;
/** BM25 (k1 1.2, b 0.75) over the agent's passages. */
export function search(kb: Kb, query: string, k = 8): Hit[] {
  const ix = index(kb);
  const q = [...new Set(terms(query))];
  if (!q.length) return [];
  const hits: Hit[] = [];
  ix.docs.forEach((d, i) => {
    let score = 0;
    for (const w of q) {
      let f = 0; for (const x of d) if (x === w) f++;
      if (!f) continue;
      score += idf(ix, w) * (f * 2.2) / (f + 1.2 * (0.25 + 0.75 * d.length / ix.avg));
    }
    // The agent's own sourced notes were chosen for its role, so they rank a little above the official-docs library.
    if (score > 0) hits.push({ i, score: kb.sources[kb.passages[i][0]]?.note.startsWith('_library/') ? score : score * NOTE_BOOST, source: kb.passages[i][0], text: kb.passages[i][1] });
  });
  return hits.sort((a, b) => b.score - a.score || a.i - b.i).slice(0, k);
}

/** Share of the question's topic weight (idf) that the best passages cover. */
export function coverage(kb: Kb, query: string, hits: Hit[]): number {
  const ix = index(kb);
  const q = [...new Set(terms(query))];
  if (!q.length) return 0;
  const seen = new Set(hits.flatMap((h) => ix.docs[h.i]));
  // A word the notes never use weighs like their rarest word (a product or standard they don't know), unless it is
  // an everyday or knowledge-base-wide word ("boss", "touch"), which only rephrases the question.
  const unknown = UNKNOWN_W * Math.log(1 + (ix.n - 0.5) / 1.5);
  let total = 0, got = 0;
  for (const w of q) { const v = ix.df.has(w) ? idf(ix, w) : kb.common?.has(w) || /^[\d.]+$/.test(w) ? GENERIC : unknown; total += v; if (seen.has(w)) got += v; }
  return total ? got / total : 0;
}

/**
 * True when the picked passages match the question's topic: at least one topic word ("hsts", "chroma"), not only
 * everyday ones ("three", "keep"), or one passage holding three of the question's words together ("event", "name",
 * "google" in a passage on Google Analytics 4 event names).
 */
export function onTopic(kb: Kb, query: string, hits: Hit[]): boolean {
  const ix = index(kb);
  const q = new Set(terms(query));
  if (hits.some((h) => ix.docs[h.i].some((w) => q.has(w) && !kb.everyday?.has(w) && !/^\d+$/.test(w)))) return true;
  return hits.some((h) => new Set(ix.docs[h.i].filter((w) => q.has(w))).size >= 3);
}

const GENERIC = 1.0;
export const UNKNOWN_W = 1.0;

const DAYS = /^(monday|tuesday|wednesday|thursday|friday|saturday|sunday|january|february|march|april|may|june|july|august|september|october|november|december)$/i;
/**
 * Names and identifiers in the question that the notes must contain for the answer to come from them: a product,
 * standard or law ("Flutter", "CarPlay", "SAFe", "Quebec"), or a version or number right after one ("Gemma 2",
 * "CC BY 5.0", "ISO/IEC 42099"). Everyday words and sentence-initial capitals don't count, so "What does…" and
 * "on Friday" never do.
 */
export function names(kb: Kb, query: string): string[] {
  const out: string[] = [];
  const re = /[A-Za-z0-9]+(?:[.+#][A-Za-z0-9]+)*\+*/g;
  let prev = '';
  for (const m of query.matchAll(re)) {
    const w = m[0], lower = w.toLowerCase(), at = m.index ?? 0;
    const initial = /(^|[.!?:;\n"“]\s*)$/.test(query.slice(0, at));
    const common = kb.common?.has(stem(lower)) || STOP.has(lower) || DAYS.test(w);
    const prevName = /^[A-Z]/.test(prev);
    prev = w;
    if (/\d/.test(w)) {
      // A version or code number right after a name ("Gemma 2", "BY 5.0", "IEC 42099"); values such as "52" are not.
      if (prevName && (/\d\.\d/.test(w) || /^\d{3,}$/.test(w)) && !/^(19|20)\d\d$/.test(w)) out.push(w);
      continue;
    }
    if (w.length < 2) continue;
    if (/[a-z][A-Z]/.test(w)) { if (!kb.known?.has(w)) out.push(w); continue; } // mixed case: SAFe, CarPlay
    if (common) continue;
    if (/^[A-Z]/.test(w) && !initial) out.push(w);                   // a capitalised word mid-sentence: Flutter, Quebec
  }
  // A run of capitalised words is one name ("Edge Shield Pro", "Service Standard"): the notes must use the phrase.
  for (const m of query.matchAll(/\b[A-Z][A-Za-z0-9+#-]*(?:\.[A-Za-z0-9]+)*(?:[ \t]+[A-Z][A-Za-z0-9+#-]*(?:\.[A-Za-z0-9]+)*)+/g)) {
    const words = m[0].split(/\s+/);
    if (/(^|[.!?:;\n"“]\s*)$/.test(query.slice(0, m.index ?? 0))) words.shift();
    if (words.length >= 2) out.push(words.join(' '));
  }
  return [...new Set(out)];
}

/** True when the knowledge file mentions the name. Mixed-case names whose lower case is an everyday word ("SAFe") must match case. */
function mentions(kb: Kb, name: string): boolean {
  const ix = index(kb);
  const lower = name.toLowerCase();
  if (/\s/.test(name)) {
    // A phrase is mentioned when one passage has all its words ("GOV.UK Service Standard", "Apple Watch").
    const want = [...new Set(terms(name))];
    return ix.docs.some((d) => want.every((w) => d.includes(w)));
  }
  if (/[a-z][A-Z]/.test(name) && kb.everyday?.has(stem(lower))) {
    const re = new RegExp(`\\b${name.replace(/[.+#]/g, '\\$&')}\\b`);
    return kb.passages.some(([s, t]) => re.test(t) || re.test(kb.sources[s]?.title ?? ''));
  }
  if (terms(name).every((t) => ix.df.has(t))) return true;
  // An acronym is also mentioned by the words it stands for: "DTCG" by "Design Tokens Community Group".
  if (/^[A-Z]{2,6}$/.test(name)) {
    const re = new RegExp(`\\b${[...name].map((c) => `${c}[a-z]*`).join('[\\s-]+')}\\b`, 'i');
    return kb.passages.some(([s, t]) => re.test(t) || re.test(kb.sources[s]?.title ?? ''));
  }
  return false;
}
export const COVER_MIN = 0.35;   // at least half of the question's topic weight must be in the picked passages
export const SCORE_MIN = 3.0;   // and the best passage must be a real match, not one shared common word

/**
 * Picks passages for a question within maxChars and numbers their sources [1]..[n]. Returns null when the
 * knowledge file does not cover the question well enough to answer from it.
 */
export function pick(kb: Kb, query: string, maxChars: number, maxPassages = 6): Picked | null {
  const hits = search(kb, query, 12);
  if (!hits.length) return null;
  const top = hits[0].score;
  // Keep passages that score at least 35% of the best one: the rest are usually off-topic.
  const strong = hits.filter((h) => h.score >= top * 0.35);
  const cov = coverage(kb, query, strong.slice(0, maxPassages));
  if (top < SCORE_MIN || cov < COVER_MIN || !onTopic(kb, query, strong.slice(0, maxPassages))) return null;
  // A question about a name the notes never mention (another product, law or version) is not covered.
  if (names(kb, query).some((n) => !mentions(kb, n))) return null;
  const order: number[] = []; const bySource = new Map<number, string[]>();
  let used = 0; const kept: Hit[] = [];
  for (const h of strong) {
    if (kept.length >= maxPassages) break;
    const add = h.text.length + 4 + (bySource.has(h.source) ? 0 : (kb.sources[h.source]?.title.length ?? 0) + 30);
    if (used + add > maxChars) continue;
    used += add; kept.push(h);
    if (!bySource.has(h.source)) { bySource.set(h.source, []); order.push(h.source); }
    bySource.get(h.source)!.push(h.text);
  }
  if (!kept.length) return null;
  const sources = order.map((s) => kb.sources[s]);
  const block = order.map((s, n) => {
    const src = kb.sources[s];
    return `[${n + 1}] ${src.title}${src.pub ? ` (${src.pub})` : ''}\n${bySource.get(s)!.map((t) => `- ${t}`).join('\n')}`;
  }).join('\n');
  return { sources, block, hits: kept, coverage: cov, top };
}

/** The question a follow-up refers to: short follow-ups ("tell me more", "and for mobile?") borrow the last question. */
export function retrievalQuery(latest: string, previous = ''): string {
  return terms(latest).length < 3 && previous ? `${latest} ${previous}` : latest;
}

// ------------------------------------------------------------------ answer text
export const NOT_COVERED = "My sources don't cover that.";
const NOT_COVERED_RE = /(sources|notes) (don'?t|do not|doesn'?t|does not) (cover|contain|answer|include|mention)/i;

/** The fixed answer when the knowledge file has nothing on the question: no model call, no guessing. */
export function notCoveredText(kb: Kb | undefined, name: string): string {
  const titles = [...new Set((kb?.sources ?? []).filter((s) => !s.note.startsWith('_')).map((s) => s.title))].slice(0, 5);
  return `I can't answer that from my sourced notes, so I won't guess.${titles.length ? `\n\nAs ${name}, my notes cover topics such as:\n${titles.map((t) => `- ${t}`).join('\n')}` : ''}\n\nTry asking about one of these, or ask the whole team.`;
}

export const sourcesMarkdown = (sources: KbSource[], heading = 'Sources') =>
  `\n\n**${heading}**\n${sources.map((s, n) => `${n + 1}. [${s.title}](${s.url})${s.pub ? ` · ${s.pub}` : ''}`).join('\n')}`;

/**
 * Turns the model's draft into the final grounded answer: drops citation numbers that point nowhere, removes links
 * that are not one of the sources, and lists the sources the answer cites (or all picked ones if it cites none).
 * A model reply that says the sources don't cover it becomes the standard not-covered answer.
 */
export function finishAnswer(draft: string, picked: Picked, kb: Kb | undefined, name: string): { text: string; cited: KbSource[]; covered: boolean } {
  const body = draft.trim();
  if (!body || (NOT_COVERED_RE.test(body) && body.length < 200)) return { text: notCoveredText(kb, name), cited: [], covered: false };
  const n = picked.sources.length;
  const allowed = new Set(picked.sources.map((s) => s.url));
  const used = new Set<number>();
  let text = body.replace(/\[(\d{1,2}(?:\s*[,–-]\s*\d{1,2})*)\]/g, (m, inner: string) => {
    const nums = inner.split(/\s*[,–-]\s*/).map(Number).filter((x) => x >= 1 && x <= n);
    nums.forEach((x) => used.add(x));
    return nums.length ? `[${nums.join(', ')}]` : '';
  });
  text = text.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, (m, label, url) => (allowed.has(url) ? m : label))
    .replace(/(^|[\s(])https?:\/\/[^\s)]+/g, (m, pre) => (allowed.has(m.trim().replace(/^\(/, '')) ? m : `${pre}(link removed: not one of my sources)`))
    .replace(/\*\*Sources\*\*[\s\S]*$/i, '').trim();
  // All picked sources, in their original order, so [2] in the text matches "2." in the list.
  const heading = used.size ? 'Sources' : 'Sources this answer is based on';
  return { text: `${text}${sourcesMarkdown(picked.sources, heading)}`, cited: [...used].sort((a, b) => a - b).map((x) => picked.sources[x - 1]), covered: true };
}

/** Removes the sources list from an earlier answer before it is sent back as chat history (saves context). */
export const stripSources = (t: string) => t.replace(/\n*\*\*Sources[^*]*\*\*[\s\S]*$/i, '').trim();

// ------------------------------------------------------------------ loading
type Common = Pick<Kb, 'common' | 'everyday' | 'known'>;
let commonP: Promise<Common> | undefined;
/** Everyday and knowledge-base-wide words, as stemmed terms. */
export const commonTerms = (words: string[]) => new Set(terms(words.join(' ')));
/** The shared word lists of web/public/kb/_common.json, ready for a Kb. */
export const commonOf = (j: { words?: string[]; everyday?: string[]; names?: string[] }): Common =>
  ({ common: commonTerms(j.words ?? []), everyday: commonTerms(j.everyday ?? []), known: new Set(j.names ?? []) });
function loadCommon() {
  commonP ??= fetch('/kb/_common.json').then((r) => (r.ok ? r.json() : {})).then(commonOf).catch(() => ({}));
  return commonP;
}
const loaded = new Map<string, Promise<Kb | undefined>>();
export function loadKb(slug: string): Promise<Kb | undefined> {
  if (!/^[a-z0-9-]+$/.test(slug)) return Promise.resolve(undefined);
  let p = loaded.get(slug);
  if (!p) {
    p = Promise.all([fetch(`/kb/${slug}.json`).then((r) => (r.ok ? r.json() as Promise<Kb> : undefined)), loadCommon()])
      .then(([kb, common]) => (kb ? { ...kb, ...common } : undefined)).catch(() => undefined);
    loaded.set(slug, p);
    p.then((k) => { if (!k) loaded.delete(slug); });
  }
  return p;
}
