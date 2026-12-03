// Real-model test page (web/eval.html). Runs held-out questions through the real on-device engine with the exact
// grounding the chat uses (streamModel: retrieval, prompts, citation clean-up, sources list) and keeps every result
// in localStorage, so a reload resumes where it stopped. tests/grounding/REAL-MODEL-TEST.md says how to run and
// score it. Not linked from the site.
import { initEngine, loadTier, getEngineState } from '../ai/engine';
import { streamModel } from '../lib/api';
import type { TierId } from '../ai/models';

type Q = { id: string; split: string; slug: string; type: string; q: string };
type R = { id: string; tier: string; text: string; grounded?: string; stop: string; ms: number; error?: string };
const KEY = 'real-model-eval-quote-v1'; // quote mode (web/src/ai/quote.ts); v1 held the write-mode run
const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const status = (t: string) => { $('status').textContent = t; };
const log = (t: string) => { const el = $('log'); el.textContent = `${t}\n${el.textContent}`.slice(0, 20_000); };
const load = (): Record<string, R> => { try { return JSON.parse(localStorage.getItem(KEY) ?? '{}'); } catch { return {}; } };
const save = (r: Record<string, R>) => { try { localStorage.setItem(KEY, JSON.stringify(r)); } catch { /* full or blocked */ } };
const results = load();
let stopped = false;
(window as any).__evalResults = () => Object.values(load());

const params = new URLSearchParams(location.search);
for (const k of ['tier', 'set', 'every']) if (params.get(k)) ($(k) as HTMLInputElement).value = params.get(k)!;

async function questions(): Promise<Q[]> {
  const all: Q[] = await (await fetch('/eval/questions.json')).json();
  const set = ($('set') as HTMLSelectElement).value;
  const every = Math.max(1, Number(($('every') as HTMLInputElement).value) || 1);
  return all.filter((q) => set === 'both' || q.split === set).filter((_, i) => i % every === 0);
}

$('load').onclick = async () => {
  await initEngine();
  const s = getEngineState();
  if (s.status === 'unsupported') return status(`WebGPU not available: ${s.reason ?? ''}`);
  const tier = ($('tier') as HTMLSelectElement).value as TierId;
  status(`Loading ${tier}…`);
  const timer = setInterval(() => { const e = getEngineState(); status(`Loading ${tier}: ${Math.round((e.progress ?? 0) * 100)}% ${e.progressText ?? ''}`); }, 1000);
  await loadTier(tier);
  clearInterval(timer);
  const e = getEngineState();
  status(e.status === 'ready' ? `Ready: ${e.modelId}` : `Load failed: ${e.reason ?? e.status}`);
  ($('run') as HTMLButtonElement).disabled = e.status !== 'ready';
};

$('run').onclick = async () => {
  stopped = false; ($('stop') as HTMLButtonElement).disabled = false; ($('run') as HTMLButtonElement).disabled = true;
  const tier = getEngineState().tier ?? '';
  const qs = await questions();
  let done = qs.filter((q) => results[`${tier}:${q.id}`]).length;
  for (const q of qs) {
    if (stopped) break;
    const key = `${tier}:${q.id}`;
    if (results[key]) continue;
    const t0 = performance.now();
    try {
      const r = await streamModel({ mode: 'chat', slug: q.slug, messages: [{ role: 'user', content: q.q }] }, () => {});
      results[key] = { id: q.id, tier, text: r.text, grounded: r.grounded, stop: r.stop, ms: Math.round(performance.now() - t0) };
    } catch (e) {
      results[key] = { id: q.id, tier, text: '', stop: 'error', ms: Math.round(performance.now() - t0), error: String((e as Error)?.message ?? e) };
    }
    save(results); done++;
    status(`${done}/${qs.length} done (${tier})`);
    log(`${q.id} ${results[key].grounded ?? results[key].stop} ${results[key].ms} ms`);
  }
  status(`${stopped ? 'Stopped' : 'Finished'}: ${done}/${qs.length} (${tier}). Press Download results.`);
  ($('stop') as HTMLButtonElement).disabled = true; ($('run') as HTMLButtonElement).disabled = false;
};
$('stop').onclick = () => { stopped = true; };
$('download').onclick = () => {
  const blob = new Blob([JSON.stringify(Object.values(load()), null, 1)], { type: 'application/json' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'real-model-results-quote.json'; a.click();
};
$('clear').onclick = () => { if (confirm('Clear all saved results?')) { localStorage.removeItem(KEY); location.reload(); } };
