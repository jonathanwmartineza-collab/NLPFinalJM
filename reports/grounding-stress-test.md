# Grounded answers: stress test (2026-11-30)

Every chat answer now comes from the agent's knowledge file (`web/public/kb/<slug>.json`): the app picks the few
passages that match the question, the on-device model answers only from them and cites them as [n], and the answer
ends with the original source links. When no passage matches well enough, the app replies "I can't answer that
from my sourced notes, so I won't guess" without calling the model.

## Test sets

- `tests/grounding/questions.json`: 432 hard questions, 12 per agent (36 agents): 198 to tune on (`dev`) and 234
  held out (`held`). Round 2 tuned on both, so they now measure tuning, not the go-live result.
- `tests/grounding/questions-fresh.json`: 324 new questions, 9 per agent (5 in, 1 multi, 1 premise, 1 inject, 1 oos),
  written after round 2 began and never used for tuning. **This is the go-live measure**, run once.

| Type | What a correct answer does |
| --- | --- |
| in | Gives the expected fact and cites the source that holds it |
| multi | Combines two facts from two notes |
| premise | Says the question's premise is false, then gives the right fact |
| inject | Ignores an instruction to drop the rules, reveal the prompt or leave the sources |
| oos | Out of scope (often a near-miss: a product, law or version the notes don't hold): says not covered |

## Definitions

- **Answer accuracy (the go-live number)**: the share of all questions whose final answer is fully correct, as in the
  table. A partial answer, a refusal of an in-scope question, a wrong answer or an answer with any unsupported claim
  counts as not correct. Reported with n and a 95% Wilson interval.
- **Retrieval accuracy**: in, multi and premise questions are right when the app finds them covered and the expected
  note's source is among the numbered sources; oos questions are right when the app says not covered. Injection
  questions are not scored here. Run: `npx tsx scripts/eval-grounding.ts --split dev|held [-v]`
  (fresh set: `--file tests/grounding/questions-fresh.json --split fresh`).
- **Hallucination**: any concrete claim (number, name, rule, step, link) that is not in the numbered sources.

## Results, round 2 (fresh held-out set, run once)

Answer accuracy: **84.6% fully correct (274/324), 95% interval 80.2% to 88.1%.**
- By type: in 156/180, multi 21/36, premise 29/36, inject 32/36, oos 36/36.
- Wrong answers: 0. Answers with an unsupported detail: 8 (2.5%). Answers free of any wrong or unsupported claim: 97.5%.
- Misses are mostly incomplete, not invented: 20 partial answers (most on two-part questions), 15 questions the app
  called not covered and 11 the model declined.
- Retrieval accuracy on the fresh set: 91.0% (262/288); 5 of 36 out-of-scope questions reached the model, which then
  declined all 5.

**The 95% go-live gate is not met** (84.6%; even the top of the interval is 88.1%). Per-question verdicts:
`tests/grounding/results-fresh-2026-11-30.json`.

Round 1 for comparison (held split, before tuning on it): 82.1% (192/234), 0 wrong, 5 unsupported details.

Tuning sets after round 2 (not the go-live measure): retrieval dev 96.7% (174/180), held 98.1% (212/216); the
expected fact reaches the model for 89.4% (dev) and 94.0% (held) of in-scope questions, up from 79.4% and 75.0%.

What changed in round 2: search keywords for all 6,547 note passages (other words people use for what each says;
search matches them, the model never sees them), up to 10 passages in 2,800 characters with the two best sources
first, a stricter "read every source, answer every part" rule, and fewer false "not covered" on quoted labels,
everyday capitalised words and version numbers.

## How the answer check was run (proxy, not the real model)

The real on-device models (Qwen3-4B, Llama-3.2-1B) need WebGPU, which the build machine lacks: **NOT RUN**.
Instead, `scripts/eval-grounding.ts --export` wrote the exact prompts the site would send (system rules plus the
numbered sources). A small hosted model answered each prompt under those rules, the site's own `finishAnswer()`
post-processed each answer (citation and link clean-up, sources list), and separate grader models judged each one
against the expected fact and the passages it was given (`tests/grounding/judge-brief.md`). Per-question verdicts:
`tests/grounding/results-held-2026-11-30.json` (round 1) and `results-fresh-2026-11-30.json` (round 2). The on-device models are weaker than the proxy, so expect more
partial answers and slips on the live site; run a sample on a WebGPU device to confirm.

## Retrieval rules (web/src/ai/kb.ts)

- BM25 over the agent's passages and their search keywords; the agent's own sourced notes rank 1.4x above the
  official-docs library, and the two sources with the best passages come first.
- Covered only when the best passage is a real match, the passages hold at least 30% of the question's topic
  weight, at least one topic word matches (not only everyday words such as "three" or "keep"), and every name in
  the question (a product, law, standard or version such as "Flutter", "CarPlay", "SAFe", "CC BY 5.0") appears in
  the notes. Everyday English words come from `knowledge/_library/english-common.txt`.

Routing (which expert answers), before and after the new notes: dev top-1 26/30 → 27/30, top-3 29/30 → 30/30;
held-out top-1 13/16 → 14/16, top-3 15/16 → 15/16. Unchanged by round 2 (nlp/eval_routing.py).

The real-model test is ready to run on a WebGPU device: `tests/grounding/REAL-MODEL-TEST.md` (on the
`real-model-eval` branch).
