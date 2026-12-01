// BrainyApp2 has no server AI. This keeps the original streamModel() interface, but every mode runs on the
// visitor's device through the local engine (web/src/ai/engine.ts).
import type { Plan } from './types';
import { chat, EngineError, type ChatMessage } from '../ai/engine';
import { BUDGET } from '../ai/models';
import { system, groundedSystem, getAgent, fitHistory, withContext, EXPERT_TASK, REVIEW_TASK, SYNTH_TASK, SYNTH_GROUNDED } from '../ai/prompts';
import { loadKb, pick, retrievalQuery, notCoveredText, finishAnswer, stripSources, type Kb, type KbSource, type Picked } from '../ai/kb';
import { routeQuestion } from '../ai/router';
import { detectInjection, injectionNote } from '../ai/safety';
import { LeakGuard, redactLeaks } from '../ai/leakguard';
import { ANSWER_STYLE, sentences, quoteMessages, parsePick, quoteBody } from '../ai/quote';

export class ApiError extends Error {
  constructor(public code: string, message: string, public resetAt?: string) { super(message); }
}
/** grounded: 'answered' (from the picked sources, listed under the text) or 'not-covered' (fixed reply, no model call). */
export type StreamResult = { text: string; stop: string; complete: boolean; plan?: Plan; runToken?: string; model?: string; grounded?: 'answered' | 'not-covered' };
type Contribution = { slug: string; text: string };
/** context: earlier team-chat turns from teamContext() (team modes); previous: earlier questions (routing). */
export type LocalRequest =
  | { mode: 'chat'; slug: string; messages: { role: 'user' | 'assistant'; content: string }[] }
  | { mode: 'route'; question: string; previous?: string }
  | { mode: 'expert'; slug: string; question: string; subQuestion: string; context?: string; runToken?: string }
  | { mode: 'review' | 'synth'; question: string; contributions: Contribution[]; context?: string; runToken?: string };

const joinContrib = (cs: Contribution[], each: number) =>
  cs.map((c) => `## ${getAgent(c.slug)?.name ?? c.slug} (${getAgent(c.slug)?.title ?? 'expert'})\n${c.text.slice(0, each)}`).join('\n\n');

/** Appends the takeover reminder to the newest visitor message when the visitor's own words try to change the expert's role. */
function guardLast(messages: ChatMessage[], slug: string, visitorText?: string) {
  const last = messages[messages.length - 1];
  const a = getAgent(slug);
  if (a && last?.role === 'user' && detectInjection(visitorText ?? last.content)) messages[messages.length - 1] = { ...last, content: last.content + injectionNote(a.name, a.title) };
}

/**
 * A question that asks several things gets its parts listed after it, so a small model answers each one rather
 * than only the first. Added to the request only (never to the stored chat), after the takeover check.
 */
export function partsNote(picked: Picked | null | undefined): string {
  const ps = picked?.parts ?? [];
  return ps.length > 1 ? `\n\n(This asks ${ps.length} things. Answer each in order, from the sources: ${ps.map((p, i) => `${i + 1}) ${p.slice(0, 160)}`).join(' ')})` : '';
}
function addParts(messages: ChatMessage[], picked: Picked | null | undefined) {
  const last = messages[messages.length - 1]; const note = partsNote(picked);
  if (note && last?.role === 'user') messages[messages.length - 1] = { ...last, content: last.content + note };
}

/** System prompt with the picked sources when grounded; the part before the sources keeps its own cap. */
function sys(slug: string, task: string, picked: Picked | null | undefined, knowledgeChars: number) {
  if (!picked) return system(slug, task).slice(0, BUDGET.systemChars);
  const head = groundedSystem(slug, '', task);
  return `${head.slice(0, BUDGET.systemChars)}${picked.block.slice(0, knowledgeChars)}`;
}

/** The messages and answer length for one request (pure: no model call). Exported for unit tests. */
export function buildMessages(body: Exclude<LocalRequest, { mode: 'route' }>, picked?: Picked | null): { messages: ChatMessage[]; maxTokens: number } {
  let messages: ChatMessage[];
  switch (body.mode) {
    case 'chat': {
      if (!getAgent(body.slug)) throw new ApiError('bad_agent', 'Unknown expert.');
      const history = body.messages.map((m) => (m.role === 'assistant' ? { ...m, content: stripSources(m.content) } : m));
      messages = [{ role: 'system', content: sys(body.slug, '', picked, BUDGET.knowledgeChars) }, ...fitHistory(history, BUDGET.historyChars, BUDGET.inputChars)];
      guardLast(messages, body.slug);
      addParts(messages, picked);
      return { messages, maxTokens: BUDGET.maxTokens };
    }
    case 'expert': {
      const q = body.question.slice(0, BUDGET.inputChars);
      messages = [{ role: 'system', content: sys(body.slug, EXPERT_TASK, picked, BUDGET.expertKnowledgeChars) }, { role: 'user', content: withContext(q, body.context) }];
      // Only the new question is checked for a takeover: earlier turns are context, not the visitor's new request.
      guardLast(messages, body.slug, q);
      addParts(messages, picked);
      return { messages, maxTokens: 300 };
    }
    case 'review':
      messages = [{ role: 'system', content: system('red-team-reviewer', REVIEW_TASK).slice(0, BUDGET.systemChars) }, { role: 'user', content: `${withContext(`Question:\n${body.question.slice(0, 800)}`, body.context)}\n\nExpert answers:\n${joinContrib(body.contributions, 700)}` }];
      return { messages, maxTokens: 220 };
    case 'synth':
      messages = [{ role: 'system', content: system('orchestrator', picked ? `${SYNTH_TASK} ${SYNTH_GROUNDED}` : SYNTH_TASK).slice(0, BUDGET.systemChars) }, { role: 'user', content: `${withContext(`Visitor's question:\n${body.question.slice(0, 800)}`, body.context)}\n\nInputs:\n${joinContrib(body.contributions, Math.floor(3_000 / Math.max(1, body.contributions.length)))}` }];
      return { messages, maxTokens: 600 };
  }
}

/** The visitor's latest question (and the one before, for short follow-ups) that picks the passages. */
function queryFor(body: Exclude<LocalRequest, { mode: 'route' }>): string {
  if (body.mode === 'chat') {
    const users = body.messages.filter((m) => m.role === 'user').map((m) => m.content);
    return retrievalQuery(users[users.length - 1] ?? '', users[users.length - 2] ?? '');
  }
  if (body.mode === 'expert') return `${body.subQuestion} ${body.question}`.slice(0, BUDGET.inputChars);
  return body.question;
}

const SOURCE_LINE = /^(\d+)\.\s+\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)(?:\s+·\s+(.*))?$/;
export const NOT_COVERED_START = "I can't answer that from my sourced notes";

/**
 * Team synthesis: each expert answer cites its own [1], [2]… with its own source list. Give every source one
 * team-wide number, rewrite the citations, and drop the lists, so the combined answer can cite them all.
 * Expert answers that said their notes don't cover the question are left out.
 */
export function mergeSources(contribs: Contribution[]): { contributions: Contribution[]; sources: KbSource[] } {
  const sources: KbSource[] = []; const byUrl = new Map<string, number>();
  const out: Contribution[] = [];
  for (const c of contribs) {
    if (c.text.startsWith(NOT_COVERED_START)) continue;
    const at = c.text.search(/\n\*\*Sources[^*]*\*\*\n/);
    if (at < 0) { out.push(c); continue; }
    const local = new Map<number, number>();
    for (const line of c.text.slice(at).split('\n')) {
      const m = line.match(SOURCE_LINE);
      if (!m) continue;
      if (!byUrl.has(m[3])) { byUrl.set(m[3], sources.length + 1); sources.push({ title: m[2], src: m[2], pub: m[4] ?? '', url: m[3], lic: '', note: '' }); }
      local.set(Number(m[1]), byUrl.get(m[3])!);
    }
    const body = c.text.slice(0, at).replace(/\[(\d{1,2}(?:,\s*\d{1,2})*)\]/g, (_, inner: string) => {
      const nums = inner.split(/,\s*/).map((x) => local.get(Number(x))).filter(Boolean);
      return nums.length ? `[${nums.join(', ')}]` : '';
    });
    out.push({ slug: c.slug, text: body.trim() });
  }
  return { contributions: out, sources };
}

async function quoteAnswer(body: Extract<LocalRequest, { mode: 'chat' }>, picked: Picked, kb: Kb | undefined, name: string, onText: (t: string) => void, signal?: AbortSignal): Promise<StreamResult> {
  const users = body.messages.filter((m) => m.role === 'user').map((m) => m.content);
  const question = (users[users.length - 1] ?? '').slice(0, BUDGET.inputChars);
  const sents = sentences(picked);
  try {
    const r = await chat(quoteMessages(question, sents), { maxTokens: 24, temperature: 0 }, () => {}, signal);
    if (r.finish === 'aborted') return { text: '', stop: 'aborted', complete: false };
    const draft = quoteBody(`${question} ${queryFor(body)}`, sents, parsePick(r.text, sents.length));
    if (!draft) { const t = notCoveredText(kb, name); onText(t); return { text: t, stop: 'end_turn', complete: true, grounded: 'not-covered' }; }
    const fin = finishAnswer(draft, picked, kb, name);
    onText(fin.text);
    return { text: fin.text, stop: 'end_turn', complete: true, grounded: 'answered' };
  } catch (e) {
    if (e instanceof EngineError) throw new ApiError(e.code, e.message);
    throw e;
  }
}

export async function streamModel(body: LocalRequest, onText: (t: string) => void, signal?: AbortSignal): Promise<StreamResult> {
  if (body.mode === 'route') {
    const plan = routeQuestion(body.question, (s) => !!getAgent(s), 3, body.previous ?? '');
    return { text: '', stop: 'end', complete: true, plan, runToken: 'local' };
  }
  // Grounding: experts answer only from passages picked from their own knowledge file; the team answer only from
  // the experts' cited answers. No match means a fixed "not covered" reply and no model call.
  let picked: Picked | null = null; let kb: Kb | undefined; let name = '';
  if (body.mode === 'chat' || body.mode === 'expert') {
    name = getAgent(body.slug)?.name ?? 'this expert';
    kb = await loadKb(body.slug);
    if (!kb) throw new ApiError('kb_unavailable', "Couldn't load this expert's sources. Check your connection and try again.");
    picked = pick(kb, queryFor(body), body.mode === 'chat' ? BUDGET.knowledgeChars : BUDGET.expertKnowledgeChars);
    if (!picked) { const t = notCoveredText(kb, name); onText(t); return { text: t, stop: 'end', complete: true, grounded: 'not-covered' }; }
  }
  // Quote mode (single-expert chat): the model only picks source sentences; the app shows them word for word.
  if (body.mode === 'chat' && picked && ANSWER_STYLE === 'quote') return quoteAnswer(body, picked, kb, name, onText, signal);
  if (body.mode === 'review') body = { ...body, contributions: body.contributions.map((c) => ({ ...c, text: stripSources(c.text) })) };
  if (body.mode === 'synth') {
    const m = mergeSources(body.contributions);
    if (!m.sources.length) {
      const t = "None of the experts' sourced notes cover that, so the team won't guess. Try rephrasing with the topic's key terms, or ask one expert directly.";
      onText(t); return { text: t, stop: 'end', complete: true, grounded: 'not-covered' };
    }
    body = { ...body, contributions: m.contributions };
    picked = { sources: m.sources, block: '', hits: [], coverage: 1, top: 0 };
    name = 'the team';
  }
  const { messages, maxTokens } = buildMessages(body, picked);
  // Every chat answer (expert, team, review, synthesis) passes the prompt-leak guard while it streams, so what is
  // shown, saved and passed to the next team step never contains a verbatim copy of a system prompt.
  const guard = new LeakGuard();
  let shown = '';
  const emit = (t: string) => { if (t) { shown += t; onText(t); } };
  try {
    const r = await chat(messages, { maxTokens }, (t) => emit(guard.push(t)), signal);
    // 'repeat': the repetition guard stopped a looping answer (r.text is already trimmed to before the loop).
    const stop = r.finish === 'aborted' ? 'aborted' : r.finish === 'length' ? 'max_tokens' : r.finish === 'repeat' ? 'repeat' : 'end_turn';
    emit(guard.end());
    let text = stop === 'repeat' ? redactLeaks(r.text) : shown;
    let grounded: StreamResult['grounded'];
    if (picked && stop !== 'aborted') {
      // The final text replaces the streamed draft: checked citations, no stray links, the real source list.
      const fin = finishAnswer(text, picked, kb, name);
      text = fin.text; grounded = fin.covered ? 'answered' : 'not-covered';
    }
    return { text, stop, complete: stop === 'end_turn', grounded };
  } catch (e) {
    if (e instanceof EngineError) throw new ApiError(e.code, e.message);
    throw e;
  }
}
