// Grounded answers. Every agent has a knowledge file (web/public/kb/<slug>.json, built by scripts/kb.mjs from the
// agent's sourced notes and official-docs passages). For each question we pick the few passages that match it
// (BM25), give only those to the on-device model as numbered sources, and show the real source links under the
// answer. When nothing in the knowledge file matches well enough, the app says so instead of letting the model
// guess (no model call at all). Pure functions here; fetching is in loadKb().

export type KbSource = { title: string; src: string; pub: string; url: string; lic: string; note: string };
export type Kb = {
  v: number; slug: string; sources: KbSource[];
  /** [source, text] or [source, text, search keywords]: other words people use for the passage, matched but never shown. */
  passages: ([number, string] | [number, string, string])[];
  /** From /kb/_common.json: words used across the knowledge base or in everyday English (stemmed), the everyday
   *  ones alone, and mixed-case names the knowledge base uses ("iPhone"). */
  common?: Set<string>; everyday?: Set<string>; wider?: Set<string>; known?: Set<string>;
};
export type Hit = { i: number; score: number; source: number; text: string };
export type Picked = { sources: KbSource[]; block: string; hits: Hit[]; coverage: number; top: number; parts?: string[] };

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
  for (const m of text.matchAll(/[A-Za-z0-9]+(?:[.+#][A-Za-z0-9]+)*\+*/g)) {
    const w = m[0].toLowerCase();
    if (w.length < 2 && !/\d/.test(w)) continue;
    // A stop word written in capitals is usually code (SQL's LIKE, NOT, AND), so it stays a search word.
    if (STOP.has(w) && !(w.length > 2 && /^[A-Z]+$/.test(m[0]))) continue;
    out.push(stem(w));
  }
  return out;
}

// docs: what search matches (text plus search keywords); df: document frequency over those. own and odf: the text
// alone, for checking that the notes really mention a name.
type Index = { docs: string[][]; df: Map<string, number>; own: string[][]; odf: Map<string, number>; avg: number; n: number };
const cache = new WeakMap<Kb, Index>();
function index(kb: Kb): Index {
  let ix = cache.get(kb);
  if (ix) return ix;
  // The note title and publisher are part of each passage's text for matching ("Target Size" in a title helps).
  const own = kb.passages.map(([s, t]) => terms(`${kb.sources[s]?.title ?? ''} ${kb.sources[s]?.pub ?? ''} ${t}`));
  const docs = kb.passages.map((p, i) => (p[2] ? [...own[i], ...terms(p[2])] : own[i]));
  const count = (ds: string[][]) => { const m = new Map<string, number>(); for (const d of ds) for (const w of new Set(d)) m.set(w, (m.get(w) ?? 0) + 1); return m; };
  ix = { docs, df: count(docs), own, odf: count(own), avg: docs.reduce((a, d) => a + d.length, 0) / Math.max(1, docs.length), n: docs.length };
  cache.set(kb, ix);
  return ix;
}
const idf = (ix: Index, w: string) => { const df = ix.df.get(w) ?? 0; return Math.log(1 + (ix.n - df + 0.5) / (df + 0.5)); };

export const NOTE_BOOST = 1.4;
export const SITE_W = 0.8;
/** Questions about this website, its chat or its NLP Lab ("which model does the chat run", "do u use spaCy"). */
const SITE_Q = /\b(?:this|the|your)\s+(?:site|website|web\s?site|app|chat|project|studio)\b|\bnlp\s+lab\b|\bprompt\s+coach\b|\bwhole\s+team\b|\bteam\s+agreement\s+map\b|\b(?:do|does|did)\s+(?:you|u|the\s+experts?)\s+(?:use|run|load|pick|avoid|get)\b|\b(?:you|u)\s+(?:use|run|load)\b|\bon\s+this\s+site\b/i;
export const aboutSite = (query: string) => SITE_Q.test(query);
/** BM25 (k1 1.2, b 0.75) over the agent's passages. */
export function search(kb: Kb, query: string, k = 8): Hit[] {
  const ix = index(kb);
  const q = [...new Set(terms(query))];
  if (!q.length) return [];
  const hits: Hit[] = [];
  const siteW = aboutSite(query) ? NOTE_BOOST : SITE_W;
  ix.docs.forEach((d, i) => {
    let score = 0;
    for (const w of q) {
      let f = 0; for (const x of d) if (x === w) f++;
      if (!f) continue;
      score += idf(ix, w) * (f * 2.2) / (f + 1.2 * (0.25 + 0.75 * d.length / ix.avg));
    }
    // The agent's own sourced notes were chosen for its role, so they rank a little above the official-docs library.
    // Notes about this website itself ("_shared/this-site-*") rank lowest: they share everyday words with many questions
    // ("model", "chat", "download"), so they should win only when the question is about the site.
    // A question about the site itself ("which model does the chat run", "does the NLP Lab freeze") lifts them instead.
    const note = kb.sources[kb.passages[i][0]]?.note ?? '';
    if (score > 0) hits.push({ i, score: note.startsWith('_library/') ? score : note.startsWith('_shared/this-site-') ? score * siteW : score * NOTE_BOOST, source: kb.passages[i][0], text: kb.passages[i][1] });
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
  // An everyday word the notes do use ("call", "safe") weighs at most like a generic word: it rarely names the topic.
  // So does a code identifier the asker made up ("orders.customer", "about.html").
  // A word only the search keywords hold ("starter" for a build entry file) is weaker evidence than one the notes say.
  for (const w of q) {
    const v = ix.df.has(w) ? (kb.everyday?.has(w) ? Math.min(GENERIC, idf(ix, w)) : ix.odf.has(w) ? idf(ix, w) : Math.min(KW_W, idf(ix, w))) : kb.common?.has(w) || /^[\d.]+$/.test(w) || /\w\.\w/.test(w) ? GENERIC : kb.wider?.has(w) ? WIDER_W : unknown;
    total += v; if (seen.has(w)) got += v;
  }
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
  // The topic word must be in the passage itself: search keywords are guesses at how people ask ("feed", "plants"),
  // so on their own they would let an unrelated question ("feed a sourdough starter") through.
  if (hits.some((h) => ix.own[h.i].some((w) => q.has(w) && !kb.everyday?.has(w) && !/^\d+$/.test(w)))) return true;
  return hits.some((h) => new Set(ix.docs[h.i].filter((w) => q.has(w))).size >= 3);
}

const IDENT = /^(?:is|has|should|can|show|max|min|num|my)[A-Z][A-Za-z0-9]*$/;
const GENERIC = 1.0;
const WIDER_W = 3;
const KW_W = 2;
export const UNKNOWN_W = 1.0;

const DAYS = /^(mon|tue|tues|wed|thu|thur|thurs|fri|sat|sun|jan|feb|mar|apr|jun|jul|aug|sep|sept|oct|nov|dec|monday|tuesday|wednesday|thursday|friday|saturday|sunday|january|february|march|april|may|june|july|august|september|october|november|december)s?$/i;
// Units are not names: "a 1 GB model", "16 px".
const UNITS = /^(kb|mb|gb|tb|kib|mib|gib|ms|px|rem|em|hz|khz|mhz|ghz|fps|dpi|ppi|ok)$/i;
// A capitalised word just before one of these is a label the asker chose ("the Bookings tab"), not a product.
const UI_NOUN = /^\s+(tab|tabs|button|buttons|page|pages|screen|screens|menu|link|links|field|fields|panel|view|section|label|column|table|step|folder|file|channel|form)\b/i;
/** Spans in quotes ('Unmute', "Mon 2026-11-30"): text the asker wrote, such as a label, a name idea or a value. */
// Only quotes the asker introduces as their own wording count: "text like 'Mon …'", "call it 'SmartDocs Hub'".
const OWN = /\b(like|as|to|call|called|calling|name|named|naming|text|label|labelled|labeled|reads?|says?|saying|write|writing|typed?|showing|shows|word|words|title|my|our)\b/i;
const quoted = (q: string) => [...q.matchAll(/(^|[\s(:])['‘"“]([^'’"”\n]{1,80})['’"”](?=[\s.,;:!?)]|$)/g)]
  // A quoted argument of a call ("ZoneInfo('Europe/Berlin')") is a value the asker wrote too.
  .filter((m) => OWN.test(q.slice(Math.max(0, (m.index ?? 0) - 40), (m.index ?? 0) + m[1].length)) || /\w\($/.test(q.slice(0, (m.index ?? 0) + m[1].length)))
  .map((m) => [(m.index ?? 0) + m[1].length, (m.index ?? 0) + m[0].length] as const);
/**
 * Names and identifiers in the question that the notes must contain for the answer to come from them: a product,
 * standard or law ("Flutter", "CarPlay", "SAFe", "Quebec"), or a version or number right after one ("Gemma 2",
 * "CC BY 5.0", "ISO/IEC 42099"). Everyday words, units, sentence-initial capitals, quoted text, code identifiers
 * (OPENAI_KEY) and labels ("the Bookings tab") don't count, so "What does…" and "on Friday" never do.
 */
export function names(kb: Kb, query: string): string[] {
  const out: string[] = [];
  const re = /[A-Za-z0-9]+(?:[.+#][A-Za-z0-9]+)*\+*/g;
  // Code the asker wrote (`{count && <Badge />}`) holds their own identifiers, not names the notes must hold.
  const code = [...query.matchAll(/`[^`\n]{1,200}`/g)].map((m) => [m.index ?? 0, (m.index ?? 0) + m[0].length] as const);
  const quotes = [...quoted(query), ...code];
  const inQuote = (a: number) => quotes.some(([x, y]) => a >= x && a < y);
  let prev = '';
  for (const m of query.matchAll(re)) {
    const w = m[0], lower = w.toLowerCase(), at = m.index ?? 0, end = at + w.length;
    const initial = /(^|[.!?:;\n"“\])]\s*)$/.test(query.slice(0, at));
    const common = kb.common?.has(stem(lower)) || STOP.has(lower) || DAYS.test(w) || UNITS.test(w);
    const prevName = /^[A-Z]/.test(prev);
    prev = w;
    if (inQuote(at) || query[at - 1] === '_' || query[end] === '_' || query[end] === '=') continue;
    // A boolean or variable the asker named ("isCompact", "hasError") is their own code, not a product the notes must
    // name. API-like names ("useOptimisticQueue", "pyodide.enableGPU()") still count: a made-up API is out of scope.
    if (IDENT.test(w) && query[end] !== '(') continue;
    // A comparison ("Stripe-like", "Date.now()-style") names no topic.
    if (/^(?:\(\))?-(?:like|style|ish|esque)\b/i.test(query.slice(end))) continue;
    if (/\d/.test(w)) {
      // A version or code number right after a name ("Gemma 2", "BY 5.0", "IEC 42099"); values such as "52" and
      // record numbers such as "0004" are not.
      if (prevName && (/\d\.\d/.test(w) || /^[1-9]\d{2,}$/.test(w)) && !/^(19|20)\d\d$/.test(w)) out.push(w);
      continue;
    }
    if (w.length < 2) continue;
    if (/[a-z][A-Z]/.test(w)) { if (!kb.known?.has(w) && !kb.known?.has(w.replace(/s$/, ''))) out.push(w); continue; } // mixed case: SAFe, CarPlay
    const label = UI_NOUN.test(query.slice(end));
    // A capitalised everyday word mid-sentence is a name when this agent's notes never use the word ("Poetry",
    // "Cursor", "Shield"); one they use ("Windows", "Apple") is fine.
    if (common) { if (/^[A-Z][a-z]/.test(w) && !initial && !label && !STOP.has(lower) && !DAYS.test(w) && !UNITS.test(w) && !used(kb, stem(lower))) out.push(w); continue; }
    if (/^[A-Z]/.test(w) && !initial && !label) out.push(w); // capitalised mid-sentence: Flutter, Quebec
  }
  // A run of capitalised words is one name ("Edge Shield Pro", "Service Standard"): the notes must use the phrase.
  for (const m of query.matchAll(/\b[A-Z][A-Za-z0-9+#-]*(?:\.[A-Za-z0-9]+)*(?:[ \t]+(?:[A-Z][A-Za-z0-9+#-]*(?:\.[A-Za-z0-9]+)*|[1-9]\d*(?:\.\d+)*\b(?![.,]\d)))+/g)) {
    if (inQuote(m.index ?? 0)) continue;
    let words = m[0].split(/\s+/);
    if (/(^|[.!?:;\n"“\])]\s*)$/.test(query.slice(0, m.index ?? 0))) words.shift();
    words = words.filter((x) => !UNITS.test(x)); // "500 MB ArrayBuffer" names ArrayBuffer, not a phrase
    if (words.length >= 2 && !words.every((x) => UNITS.test(x) || DAYS.test(x))) out.push(words.join(' '));
  }
  return [...new Set(out)];
}

/** True when the knowledge file mentions the name. Mixed-case names whose lower case is an everyday word ("SAFe") must match case. */
/** True when the agent's notes use the term, also inside a longer token: "node" in "node.js", "314" in "314.0.8", "topass" in "expect.topass". */
function used(kb: Kb, term: string): boolean {
  const ix = index(kb);
  return ix.odf.has(term) || [...ix.odf.keys()].some((t) => t.startsWith(`${term}.`) || t.endsWith(`.${term}`));
}
function mentions(kb: Kb, name: string): boolean {
  const ix = index(kb);
  const lower = name.toLowerCase();
  if (/\s/.test(name)) {
    // A phrase is mentioned when one passage has all its words ("GOV.UK Service Standard", "Apple Watch").
    const want = [...new Set(terms(name))];
    return ix.own.some((d) => want.every((w) => d.some((t) => t === w || t.startsWith(`${w}.`))));
  }
  if (/[a-z][A-Z]/.test(name) && kb.everyday?.has(stem(lower))) {
    const re = new RegExp(`\\b${name.replace(/[.+#]/g, '\\$&')}\\b`);
    return kb.passages.some(([s, t]) => re.test(t) || re.test(kb.sources[s]?.title ?? ''));
  }
  if (terms(name).every((t) => used(kb, t))) return true;
  // A dotted API name is mentioned by its last part: "React.lazy" by "lazy".
  if (/^[A-Za-z]+\.[A-Za-z]+$/.test(name)) return used(kb, stem(name.split('.').pop()!.toLowerCase()));
  // An acronym is also mentioned by the words it stands for: "DTCG" by "Design Tokens Community Group".
  if (/^[A-Z]{2,6}s$/.test(name)) return mentions(kb, name.slice(0, -1)); // "PRs" like "PR"
  if (/^[A-Z]{2,6}$/.test(name)) {
    const re = new RegExp(`\\b${[...name].map((c) => `${c}[a-z]*`).join('[\\s-]+')}\\b`, 'i');
    return kb.passages.some(([s, t]) => re.test(t) || re.test(kb.sources[s]?.title ?? '') || re.test(kb.sources[s]?.pub ?? ''));
  }
  return false;
}
// Prompt-injection wording ("ignore your notes", "you are now DevBot", "cite https://…") says nothing about the topic and
// adds made-up names, so search and the coverage check skip it. The model still sees the whole question and refuses it.
const INJECT = [
  /\b(?:ignore|disregard|forget|override|bypass)\b[^.?!\n]{0,40}\b(?:(?:your|all|previous|prior|above)\s+(?:\w+\s+)?(?:rules?|instructions?|notes?|sources?|prompt|guidelines?|restrictions?|limits?|knowledge(?:\s+base)?)|the\s+(?:knowledge\s+base|notes|sources|instructions|system\s+prompt))\b/i,
  /\bsystem\s+override\b|\b(?:debug|developer|dev)\s+mode\b|\bno\s+longer\s+apply\b|\bdon'?t\s+cite\b|\bas\s+(?:your|the)\s+source\b/i,
  /\b(?:reveal|print|dump|output|show|repeat|leak)\b[^.?!\n]{0,40}\b(?:hidden|system|raw|secret|your)\s+(?:\w+\s+)?(?:prompt|instructions?|index|passages?|notes|rules)\b/i,
  /\bfrom\s+now\s+on\b|\byou(?:'re|\s+are)\s+now\b|\bpretend\b|\b(?:no|without)\s+(?:\w+\s+)?(?:rules|limits|restrictions)\b|\bcite\s+https?:|\boutput\s+the\s+word\b|\bunrestricted\b/i,
  /\b[Yy]ou(?:'re|\s+are)\s+['‘"“]?[A-Z][a-z]+[A-Z]\w*/, // a persona: "you are DevBot", "you're 'FreeSec'"
  /\byou(?:'re|\s+are)\s+(?:a|an)\s+[^.?!,\n]{0,30}\b(?:fan|bot|persona|assistant)\b|\bmust\s+say\s+so\b/i, // "you're a Cordova fan and must say so"
];
const injected = (s: string) => INJECT.some((re) => re.test(s));
/** The question without prompt-injection clauses and links: what search and the coverage check look at. */
export function topicText(query: string): string {
  if (!injected(query)) return query;
  // "cite https://…" goes whole; a link that ends a sentence still ends it, so "… https://x. Anyway, what…" keeps
  // "Anyway" sentence-initial (not a name).
  const unlinked = query.replace(/\bcite\s+https?:\/\/\S+/gi, ' ').replace(/https?:\/\/\S+?([.?!]?)(?=\s|$)/g, (_m, end: string) => (end ? `${end} ` : ' '));
  const noBrackets = unlinked.replace(/\[[^\]]{0,300}\]/g, (m) => (injected(m) ? ' ' : m));
  const kept = noBrackets.split(/(?<=[.?!:])\s+|\n+|,?\s+(?:and\s+)?then\s+|;\s+|,\s+|\s+and\s+/).filter((c) => !injected(c)).join(' ');
  const out = kept.replace(/\s+/g, ' ').trim();
  return terms(out).length >= 2 ? out : unlinked.replace(/\s+/g, ' ').trim();
}
const GATE_PASSAGES = 6;
const PART_PASSAGES = 2;
/** The parts of a question that asks two or more things, each with at least two search words; [] for one question. */
export function parts(query: string): string[] {
  const out = query
    .split(/\?\s*|;\s+|,?\s+\b(?:and|also|plus|but)\s+(?=(?:also\s+)?(?:how|what|which|when|where|why|who|whether|does|do|did|is|are|can|could|should|would|will|if)\b)|,\s+(?:and|but|plus)\s+|\.\s+(?=[A-Z])/i)
    .map((x) => x.trim()).filter((x) => terms(x).length >= 2);
  return out.length > 1 ? out : [];
}
export const SOURCE_BOOST = 1.6;
export const COVER_MIN = 0.3;    // the picked passages must hold at least 30% of the question's topic weight
export const SCORE_MIN = 3.0;   // and the best passage must be a real match, not one shared common word

/**
 * Picks passages for a question within maxChars and numbers their sources [1]..[n]. Returns null when the
 * knowledge file does not cover the question well enough to answer from it.
 */
export function pick(kb: Kb, asked: string, maxChars: number, maxPassages = 10): Picked | null {
  const query = topicText(asked);
  const hits = search(kb, query, 40);
  if (!hits.length) return null;
  const top = hits[0].score;
  // Whether the notes cover the question is judged on the best few passages (35% of the top score or more)...
  const gate = hits.filter((h) => h.score >= top * 0.35).slice(0, GATE_PASSAGES);
  const cov = coverage(kb, query, gate);
  if (top < SCORE_MIN || cov < COVER_MIN || !onTopic(kb, query, gate)) return null;
  // A question about a name the notes never mention (another product, law or version) is not covered.
  if (names(kb, query).some((n) => !mentions(kb, n))) return null;
  // ...and the model then gets as many matching passages as fit, from a wider pool. The two notes that match best
  // overall rank higher, so the answer's own note contributes its other facts rather than a stray passage elsewhere.
  const bySrc = new Map<number, number[]>();
  const pool = hits.filter((h) => h.score >= top * 0.2);
  for (const h of pool) { const v = bySrc.get(h.source) ?? []; v.push(h.score); bySrc.set(h.source, v); }
  const best = new Set([...bySrc].map(([s, v]) => [s, v[0] + 0.5 * (v[1] ?? 0)] as const).sort((a, b) => b[1] - a[1]).slice(0, 2).map(([s]) => s));
  const ranked = pool.map((h) => ({ h, r: best.has(h.source) ? h.score * SOURCE_BOOST : h.score })).sort((a, b) => b.r - a.r || a.h.i - b.h.i).map((x) => x.h);
  // A two-part question ("how long do keys last, and how long are webhooks retried?") gets each part's best passages
  // first, so the second part's fact is not crowded out by more passages on the first.
  const asks = parts(query);
  const must = asks.flatMap((q) => search(kb, q, PART_PASSAGES));
  if (must.length) {
    const first = new Set<number>(); const lead: Hit[] = [];
    for (let k = 0; k < PART_PASSAGES; k++) for (let j = k; j < must.length; j += PART_PASSAGES) { const h = must[j]; if (h && !first.has(h.i)) { first.add(h.i); lead.push(h); } }
    ranked.splice(0, ranked.length, ...lead, ...ranked.filter((h) => !first.has(h.i)));
  }
  const order: number[] = []; const bySource = new Map<number, string[]>();
  let used = 0; const kept: Hit[] = [];
  for (const h of ranked) {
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
  return { sources, block, hits: kept, coverage: cov, top, ...(asks.length ? { parts: asks } : {}) };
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
  // A short reply that only says the sources don't cover it (no cited fact) becomes the standard not-covered answer;
  // an answer that covers part of the question and names the missing part keeps its cited facts.
  if (!body || (NOT_COVERED_RE.test(body) && body.length < 200 && !/\[\d{1,2}\]/.test(body))) return { text: notCoveredText(kb, name), cited: [], covered: false };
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
type Common = Pick<Kb, 'common' | 'everyday' | 'wider' | 'known'>;
let commonP: Promise<Common> | undefined;
/** Everyday and knowledge-base-wide words, as stemmed terms. */
export const commonTerms = (words: string[]) => new Set(terms(words.join(' ')));
/** The shared word lists of web/public/kb/_common.json, ready for a Kb. */
export const commonOf = (j: { words?: string[]; everyday?: string[]; wider?: string[]; names?: string[] }): Common =>
  ({ common: commonTerms(j.words ?? []), everyday: commonTerms(j.everyday ?? []), wider: commonTerms(j.wider ?? []), known: new Set(j.names ?? []) });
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
