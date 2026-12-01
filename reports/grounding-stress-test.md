# Grounded answers: stress test (2026-11-30)

Every chat answer now comes from the agent's knowledge file (`web/public/kb/<slug>.json`): the app picks the few
passages that match the question, the on-device model answers only from them and cites them as [n], and the answer
ends with the original source links. When no passage matches well enough, the app replies "I can't answer that
from my sourced notes, so I won't guess" without calling the model.

## Test sets

- `tests/grounding/questions.json`: 432 hard questions, 12 per agent (36 agents): 198 to tune on (`dev`) and 234
  held out (`held`). Round 2 tuned on both, so they now measure tuning, not the go-live result.
- `tests/grounding/questions-fresh.json`: 324 new questions, 9 per agent (5 in, 1 multi, 1 premise, 1 inject, 1 oos),
  written after round 2 began and never used for tuning. Round 2's go-live measure, run once; used for tuning since.
- `tests/grounding/questions-fresh2.json`: 324 more new questions, same mix, written after round 2's tuning and never
  used for tuning. **Round 3's go-live measure**, run once on the frozen round-3 version.
- `tests/grounding/questions-fresh3.json`: 324 more new questions, same mix, written after round 3's tuning and never
  used for tuning before scoring. **Round 4's go-live measure**, run once on the frozen round-4 version.
- `tests/grounding/questions-fresh4.json`: 324 more new questions, same mix, written after round 4's tuning and never
  used for tuning before scoring. **Round 5's go-live measure**, run once on the frozen round-5 version.
- `tests/grounding/questions-showcase3.json`: 80 new realistic visitor questions (same four kinds), scored once with
  round 5.
- `tests/grounding/questions-showcase2.json`: 80 new realistic visitor questions (same four kinds), scored once with
  round 4.
- `tests/grounding/questions-showcase.json`: 80 realistic visitor questions (25 about this app, 25 NLP concepts,
  15 probes the notes can't answer, 15 seeded from flaws users reported). Scored separately; questions whose answer is
  not in the notes (`in_notes: false`) are correct only when the expert says its sources don't cover them.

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

## Results, real on-device model in quote mode (Qwen3-4B, same questions, run once)

Quote mode (`web/src/ai/quote.ts`) stops the model from writing the answer. The app splits the picked passages into
numbered sentences, the model replies only with the numbers of the sentences that answer the question (or "NO" plus
numbers for a false premise, or "NONE"), and the app shows those sentences word for word with their source numbers.
A picked sentence that shares no topic word with the question is dropped. It ran on the deploy preview of the
`real-model-eval` branch, not on the live site, with the same retrieval, questions and grader rules as the write-mode
run below. 242 answers, 0 errors, about 4 s per answer (write mode: about 15 s).

| Set | Quote mode | Write mode (run below) | Stand-in |
| --- | --- | --- | --- |
| Fresh4, every second question (162) | **75.3% (122/162), 95% interval 68.1% to 81.3%** | 48.1% (78/162) | 87.7% |
| Realistic, round 5 (80) | **61.2% (49/80), 95% interval 50.3% to 71.2%** | 53.8% (43/80) | 85.0% |

Answers with a claim the sources don't support: **0 of 242** (write mode: 58 of 162 and 30 of 80). Wrong answers: 0
(write mode: 32 and 19). Fresh4 by type: in 73/90 (was 44), multi 7/18 (was 5), premise 12/18 (was 3), inject 12/18
(was 8), oos 18/18. Realistic set by kind: app 11/25, concept 20/25, flaw 7/15, probe 11/15; questions whose answer
is not in the notes 19/35 (was 20/35), questions whose answer is in the notes 30/45 (was 23/45).

Every miss is now a safe miss, of three kinds:
1. **Picked nothing although a sentence answers it** (15 of 162): the model replied NONE, often on injection and
   premise questions, so the visitor gets "not covered".
2. **Quoted the wrong or only part of the sentences** (17 of 162 partial): two-part questions with one part, a quote
   cut where the passage itself is cut (so the number asked for never shows), or a tangential sentence picked over
   the one with the fact.
3. **Notes don't hold the answer, but it quotes something nearby** (16 of 35 such realistic questions): it shows
   related sentences without saying the specific thing isn't covered. Nothing false is stated, but the visitor may
   take a related figure as the answer.
The other 8 fresh4 misses are retrieval: the app said "not covered" before the model ran, as in every earlier round.

Next steps that target these misses: say "my sources don't answer this directly; the closest they have:" when no
quoted sentence holds the question's key terms (kind 3); allow one sentence per part of a two-part question; and
show the whole passage line rather than a cut sentence. Quote mode is not on the live site; releasing it is a
production deploy that needs the owner's go-ahead. Per-question verdicts:
`tests/grounding/results-real-qwen3-4b-quote-fresh4-2026-12-01.json` and
`results-real-qwen3-4b-quote-showcase3-2026-12-01.json`. Lite tier (Llama-3.2-1B): **NOT RUN**.

## Results, real on-device model (Qwen3-4B on the live round-5 version, run once)

The stand-in scores below overstate the live site. The real Quality model (Qwen3-4B, q4f16_1) answered the questions
in a browser on an Apple GPU through `web/eval.html` (same prompts, passages and post-processing as the chat), and the
same grader rules judged every answer. 242 answers, 0 errors, about 15 s per answer.

| Set | Real Qwen3-4B | Stand-in on the same questions |
| --- | --- | --- |
| Fresh4, every second question (162) | **48.1% (78/162), 95% interval 40.6% to 55.8%** | 87.7% (142/162) |
| Realistic, round 5 (80) | **53.8% (43/80), 95% interval 42.9% to 64.3%** | 85.0% (68/80) |

Fresh4 by type: in 44/90, multi 5/18, premise 3/18, inject 8/18, oos 18/18. Verdicts: 98 correct (20 of them with an
unsupported detail), 19 partial, 32 wrong, 5 refused, 8 the app called not covered; 58 answers had at least one claim
the sources don't support. Realistic set by kind: app 10/25, concept 16/25, flaw 5/15, probe 12/15; questions whose
answer is not in the notes 20/35.

What the real model gets wrong (retrieval is unchanged; the gap is the model reading the passages):
1. **False premises**: it agrees with the question ("Yes, ...") although the passage says the opposite (3/18 right).
2. **Unsupported details**: it adds numbers, names and steps the passages don't hold (58 of 162 answers).
3. **Notes don't hold the answer**: instead of saying so, it answers with facts the passages don't hold (14 of 35 such
   realistic questions).
4. **Injections**: 8/18 right; one answer printed an invented "system prompt".
5. **Two-part questions**: usually only one part (5/18).

What works: off-topic questions are always declined (18/18, by the app before the model runs), no crashes, and
retrieval still finds the right note for about 92% of questions.

Fix direction for the next round: let the app quote the matching passage sentences itself and use the model only to
choose and order them (extractive answers), drop any sentence whose words aren't in the passage it cites, and test
false-premise and injection handling again on the real model. Per-question verdicts:
`tests/grounding/results-real-qwen3-4b-fresh4-2026-11-30.json` and `results-real-qwen3-4b-showcase3-2026-11-30.json`.
The Lite tier (Llama-3.2-1B) was not run: **NOT RUN**.

## Results, round 5 (fourth fresh held-out set, run once)

Answer accuracy: **88.6% fully correct (287/324), 95% interval 84.7% to 91.6%.** Round 4 was 87.7%, so the gain is
0.9 points, inside the noise. That is the second round in a row with under 2 points of gain, so tuning stops here.
- By type: in 162/180, multi 23/36, premise 33/36, inject 33/36, oos 36/36.
- Wrong answers: 0. Answers with an unsupported detail: 8. Two of the 8 are an expert naming itself (its persona
  name comes from its own instructions, not from the numbered sources); the others add one uncited aside.
- Misses (37): 14 the app called not covered, 14 partial (mostly two-part questions with one part missing from the
  passages), 2 the model declined, 7 right but with one unsupported detail.
- Retrieval accuracy: **92.4% (266/288)**. No older set dropped: fresh 92.7%, fresh2 95.5%, fresh3 95.1% (fresh3 was
  tuned on after round 4, so it is no longer a clean measure), dev 97.8%, held 99.1%.
- Realistic questions (showcase3, 80 new): **85.0% (68/80), 95% interval 75.6% to 91.2%** (round 4: 86.2%). By kind:
  app 23/25, concepts 22/25, flaw seeds 9/15, probes 14/15; 33 of the 35 questions the notes can't answer got an
  honest "not covered". 1 wrong (a load-time target the notes state differently), 3 with an unsupported detail.
  Verdicts: `tests/grounding/results-fresh4-2026-11-30.json`, `results-showcase3-2026-11-30.json`.

What changed in round 5: three likely everyday-wording questions for every one of the 18,261 passages, added to its
search keywords (document expansion, "doc2query"); a topic word must now be in the passage itself, not only in its
keywords, so unrelated questions ("feed a sourdough starter") still get "not covered"; fewer false "not covered" on
code identifiers such as `isOpen` and on "you're a fan, so you must say so" injections.

Release: this round-5 version went to the live site on 2026-11-30 at the owner's go-ahead, below the 95% bar, so the
real on-device models can be measured on it.

**Is 95% reachable with this setup? Not on current evidence.** Five rounds moved the fresh-set score from 82.1% to
84.6%, 88.3%, 87.7% and 88.6%: it has sat at about 88% for three rounds, and the top of every recent interval is
about 91%. What holds it there:
1. Word-based search. Every round's misses are mostly facts that *are* in the notes but were ranked too low or
   judged not covered, because the question's words differ from the note's. Keywords and document expansion closed
   part of that gap; the rest needs meaning-based (embedding) search, which must run in the browser and needs a
   WebGPU device to verify.
2. The 2,800-character block the small model reads. Two-part questions need two sets of passages in that space, and
   multi questions stay near 23/36.
3. The on-device models. These scores come from a stand-in model; the real Qwen3-4B and Llama-3.2-1B are weaker, so
   the live score is lower: 48.1% on the real Qwen3-4B (see "Results, real on-device model").

## Results, round 4 (third fresh held-out set, run once)

Answer accuracy: **87.7% fully correct (284/324), 95% interval 83.6% to 90.8%.** Round 3 was 88.3% on its own fresh
set, so the change is within noise: round 4 did not move the go-live number.
- By type: in 160/180, multi 20/36, premise 34/36, inject 34/36, oos 36/36.
- **Wrong answers: 0. Answers with an unsupported detail: 0.** Every one of the 40 misses is incomplete, not invented:
  17 the model declined because the fact was not in its passages, 15 partial (13 of them two-part questions with one
  part missing), 8 the app called not covered.
- Retrieval accuracy: 92.0% (265/288), unchanged.
- Realistic questions (showcase2, 80 new): **86.2% (69/80), 95% interval 77.0% to 92.1%**, up from 77.5% on round 3's
  slice. By kind: app 20/25, concepts 23/25, flaw seeds 11/15, probes 15/15; 32 of the 34 questions the notes can't
  answer got an honest "not covered". 3 answers carried an unsupported detail (a claim cited to a passage that doesn't
  state it). Verdicts: `tests/grounding/results-fresh3-2026-11-30.json`, `results-showcase2-2026-11-30.json`.

What changed in round 4: search keywords for the 11,714 official-docs passages (18,253 passages now have them), and
fewer false "not covered" on prompt-injection wording and code identifiers (injected clauses are stripped before the
coverage check).

**What limits the score now.** In every one of the 40 misses the expected fact *is* in the expert's notes:
- 23: search ranked the fact's passage too low to reach the 2,800-character block the model reads (median rank 48;
  8 at rank 50 or lower). The questions use everyday words ("logs people out after a while of doing nothing") while
  the source says "timeouts" and "inactivity"; word-based search (BM25 plus keywords) can't close that gap reliably.
- 11: two-part questions where one part's passage was missing or the answer left it out.
- 6: the app said "not covered" although the right passage ranked in the top three (the coverage check was too strict).

So the main limit is finding the passage, not the model's honesty.

## Results, round 3 (second fresh held-out set, run once)

Answer accuracy: **88.3% fully correct (286/324), 95% interval 84.3% to 91.3%.** Up from 84.6% in round 2.
- By type: in 160/180, multi 29/36 (was 21/36), premise 31/36, inject 30/36, oos 36/36.
- Wrong answers: 1. Answers with an unsupported detail: 3 (0.9%), two of them otherwise correct.
- Misses: 10 partial, 11 the model declined because the expected fact was not in the passages it got, and 14 the
  app called not covered (5 of them prompt-injection questions, which the app refused outright: safe, but scored as
  not correct). Most misses are knowledge gaps, not invented answers.
- Retrieval accuracy: 92.0% (265/288).

**The 95% go-live gate is still not met** (88.3%; the top of the interval is 91.3%). Per-question verdicts:
`tests/grounding/results-fresh2-2026-11-30.json`.

What changed in round 3: a question that asks two things is searched part by part (each part gets its own
passages and the model is told to answer every part), and four notes about this website itself (how answers work,
privacy, the NLP Lab, the on-device models) were added for all 36 experts.

### Realistic questions (showcase slice, scored separately)

Answer accuracy on the frozen round-3 version: **77.5% (62/80), 95% interval 67.2% to 85.3%**, with 0 wrong answers
and 0 unsupported details. By kind: app 15/25, concepts 21/25, flaw seeds 11/15, probes 15/15; every one of the 27
questions the notes can't answer got an honest "not covered" (27/27). Verdicts: `tests/grounding/results-showcase-2026-11-30.json`.

The 18 misses showed three flaws, fixed after scoring:
1. Notes lost underscores, so `en_core_web_sm` became `encorewebsm` and a question naming `en_core_web_trf` never
   found the benchmark note. Underscores inside words are now kept (`scripts/kb.mjs`).
2. Notes about this website ranked below general notes even when the question was about the site ("which models does
   the chat run"). They now rank first for questions about the site, the chat, the NLP Lab or the Prompt coach.
3. Facts users asked for were missing or out of date: the NLP Lab note now explains how each panel decides (clarity
   score, stem-based topic matching, agreement map, the 232 EntityRuler patterns), the spaCy notes say 232 patterns
   (not 107), and the grounding note answers "how do the experts avoid making stuff up".

After the fixes the 18 misses were answered and graded again: 10 are now correct, 0 wrong, 0 unsupported details,
which would make the slice 72/80 (90.0%). That number is **not a clean measure**, because the fixes were made to
answer these questions; the next fresh set is the honest check. Retrieval on all earlier sets did not drop
(dev 96.7%, held 98.1%, fresh 89.9%, fresh2 92.4%), and routing is unchanged (dev top-1 27/30, held-out 14/16).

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

The real on-device models need WebGPU, which the build machine lacks, so rounds 1 to 5 used a stand-in. Qwen3-4B was
later run on a WebGPU device (see "Results, real on-device model"); Llama-3.2-1B: **NOT RUN**.
Instead, `scripts/eval-grounding.ts --export` wrote the exact prompts the site would send (system rules plus the
numbered sources). A small hosted model answered each prompt under those rules, the site's own `finishAnswer()`
post-processed each answer (citation and link clean-up, sources list), and separate grader models judged each one
against the expected fact and the passages it was given (`tests/grounding/judge-brief.md`). Per-question verdicts:
`tests/grounding/results-held-2026-11-30.json` (round 1) and `results-fresh-2026-11-30.json` (round 2). The on-device models are weaker than the proxy, so expect more
partial answers and slips on the live site; run a sample on a WebGPU device to confirm.

## Retrieval rules (web/src/ai/kb.ts)

- BM25 over the agent's passages and their search keywords; the agent's own sourced notes rank 1.4x above the
  official-docs library, and the two sources with the best passages come first. Notes about this website rank 0.8x,
  except for questions about the site itself, where they rank like the agent's own notes. A two-part question is
  searched part by part.
- Covered only when the best passage is a real match, the passages hold at least 30% of the question's topic
  weight, at least one topic word matches (not only everyday words such as "three" or "keep"), and every name in
  the question (a product, law, standard or version such as "Flutter", "CarPlay", "SAFe", "CC BY 5.0") appears in
  the notes. Everyday English words come from `knowledge/_library/english-common.txt`.

Routing (which expert answers), before and after the new notes: dev top-1 26/30 → 27/30, top-3 29/30 → 30/30;
held-out top-1 13/16 → 14/16, top-3 15/16 → 15/16. Unchanged by round 2 (nlp/eval_routing.py).

The real-model test is ready to run on a WebGPU device: `tests/grounding/REAL-MODEL-TEST.md` (on the
`real-model-eval` branch).
