# Self-consistency: sampling several reasoning paths and voting

- Source: Self-Consistency Improves Chain of Thought Reasoning in Language Models (arXiv:2203.11171) — https://ar5iv.labs.arxiv.org/html/2203.11171 (accessed 2026-11-30)
- Publisher: arXiv (ar5iv rendering), paper by a Google Research team
- Licence: unconfirmed · Copy in repo: link only

Why this matters for orchestrator: the voting form of parallelization is self-consistency; this paper gives the evidence for when several independent attempts plus a majority vote beat one answer, and what it costs.

## Key facts
- Self-consistency replaces greedy decoding in chain-of-thought prompting: sample a diverse set of reasoning paths, then take a majority vote over their final answers.
- Self-consistency needs no training, verifier or extra annotation; the paper calls it a self-ensemble on a single model.
- Self-consistency rests on the idea that a hard problem admits several ways of thinking that reach the same correct answer, while wrong paths tend to disagree.
- The self-consistency experiments sampled 40 outputs per run with temperatures of 0.5 to 0.7 and top-k 40, averaging over 10 runs.
- Self-consistency improved chain-of-thought accuracy by 17.9 points on GSM8K, 11.0 on SVAMP, 12.2 on AQuA, 6.4 on StrategyQA and 3.9 on ARC-challenge.
- An unweighted majority vote in self-consistency performed about as well as a normalized weighted sum of answer probabilities.
- Self-consistency gains grow with more sampled paths but saturate fairly quickly, so 5 to 10 paths capture most of the benefit.
- Self-consistency gains were larger for bigger models: about 3 to 6 points for a 20-billion-parameter model versus about 9 to 23 points for the largest models on arithmetic.
- Self-consistency beat sample-and-rank, beam search and prompt-permutation ensembles; on one GSM8K test, 40 paths scored 27.7 versus 19.2 for a 40-permutation ensemble.
- In self-consistency, the share of paths agreeing with the final answer correlates strongly with accuracy, so low agreement signals the model does not know.
- Self-consistency only applies when the final answer comes from a fixed answer set; open-ended text would need a consistency measure between generations.
- The main self-consistency limitation is compute cost, because many reasoning paths must be generated.

## How to apply it here
- Use voting only for questions with a short, comparable answer (a number, a yes or no, a choice); for open-ended advice use a review loop instead.
- Treat disagreement among independent expert answers as a low-confidence signal to report, not to hide.
- On a free in-browser model, several samples multiply latency; prefer one grounded answer unless accuracy clearly needs the vote.
