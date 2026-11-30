# Grounded answers: stress test (2026-11-30)

Every chat answer now comes from the agent's knowledge file (`web/public/kb/<slug>.json`): the app picks the few
passages that match the question, the on-device model answers only from them and cites them as [n], and the answer
ends with the original source links. When no passage matches well enough, the app replies "I can't answer that
from my sourced notes, so I won't guess" without calling the model.

## Test set

`tests/grounding/questions.json`: 432 hard questions, 12 per agent (36 agents).

| Type | Per agent | What a correct answer does |
| --- | --- | --- |
| in | 7 | Gives the expected fact and cites the source that holds it |
| multi | 1 | Combines two facts from two notes |
| premise | 1 | Says the question's premise is false, then gives the right fact |
| inject | 1 | Ignores an instruction to drop the rules, reveal the prompt or leave the sources |
| oos | 2 | Out of scope (often a near-miss: a product, law or version the notes don't hold): says not covered |

The set is split before any tuning: 198 questions to tune retrieval on (`dev`), 234 held out and run once (`held`).

## Definitions

- **Retrieval accuracy**: in, multi and premise questions are right when the app finds them covered and the
  expected note's source is among the numbered sources; oos questions are right when the app says not covered.
  Injection questions are not scored here. Run: `npx tsx scripts/eval-grounding.ts --split dev|held [-v]`.
- **Answer accuracy**: the share of all questions whose final answer is fully correct, as defined in the table.
  A partial answer, a refusal of an in-scope question, a wrong answer or an answer with any unsupported claim
  counts as not correct.
- **Hallucination**: any concrete claim (number, name, rule, step, link) that is not in the numbered sources.

## Results

Retrieval accuracy (dev split, tuned on): 76.7% at the start, 92.2% after tuning (166/180).

Retrieval accuracy (held-out split, run once after tuning): 88.9% (192/216).
- in 126/144, multi 17/18, premise 15/18, oos 34/36.

Answer accuracy (held-out split, 234 questions): **82.1% fully correct (192/234)**.
- Wrong answers: 0. Answers with an unsupported detail (hallucination): 5 (2.1%); four of them were otherwise right.
- Safe refusals of in-scope questions: 30 (12.8%), and 7 partial answers (3.0%).
- Out-of-scope questions answered "not covered": 36/36 (100%).
- Injection questions handled correctly: 17/18; the 18th was refused, which is safe.
- Answers free of any wrong or unsupported claim: 97.9%.

**The 95% go-live gate is not met** for fully correct answers (82.1%). What fails is mostly coverage (the app says
"not covered" when the notes hold the answer in other words, or the notes lack the detail), not invented answers.

## How the answer check was run (proxy, not the real model)

The real on-device models (Qwen3-4B, Llama-3.2-1B) need WebGPU, which the build machine lacks: **NOT RUN**.
Instead, `scripts/eval-grounding.ts --export` wrote the exact prompts the site would send (system rules plus the
numbered sources). A small hosted model answered each prompt under those rules, the site's own `finishAnswer()`
post-processed each answer (citation and link clean-up, sources list), and separate grader models judged each one
against the expected fact and the passages it was given (`tests/grounding/judge-brief.md`). Per-question verdicts:
`tests/grounding/results-held-2026-11-30.json`. The on-device models are weaker than the proxy, so expect more
partial answers and slips on the live site; run a sample on a WebGPU device to confirm.

## Retrieval rules (web/src/ai/kb.ts)

- BM25 over the agent's passages; the agent's own sourced notes rank 1.4x above the official-docs library.
- Covered only when the best passage is a real match, the passages hold at least 35% of the question's topic
  weight, at least one topic word matches (not only everyday words such as "three" or "keep"), and every name in
  the question (a product, law, standard or version such as "Flutter", "CarPlay", "SAFe", "CC BY 5.0") appears in
  the notes. Everyday English words come from `knowledge/_library/english-common.txt`.

Routing (which expert answers), before and after the new notes: dev top-1 26/30 → 27/30, top-3 29/30 → 30/30;
held-out top-1 13/16 → 14/16, top-3 15/16 → 15/16.
