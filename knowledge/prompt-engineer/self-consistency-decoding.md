# Self-consistency: sample several answers and take the majority

- Source: Self-Consistency Improves Chain of Thought Reasoning in Language Models (arXiv 2203.11171) — https://arxiv.org/pdf/2203.11171 (accessed 2026-11-30)
- Publisher: arXiv (Cornell University); paper presented at ICLR 2023
- Licence: unconfirmed · Copy in repo: link only

Why this matters for prompt-engineer: self-consistency is a prompt-level technique that improves reasoning answers without changing the prompt itself, and the agreement between samples doubles as a cheap confidence signal for evals.

## Key facts
- Self-consistency decoding replaces greedy decoding in chain-of-thought prompting: sample several diverse reasoning paths, then return the most common final answer.
- Self-consistency aggregates answers by an unweighted majority vote and needs no training, fine-tuning, verifier model or extra annotation.
- The self-consistency paper sampled with temperature 0.5 and top-k 40 for UL2-20B and LaMDA-137B, temperature 0.7 and top-k 40 for PaLM-540B, and temperature 0.7 without top-k for GPT-3 code-davinci.
- Self-consistency gains over chain-of-thought were +17.9 points on GSM8K, +11.0 on SVAMP, +12.2 on AQuA, +6.4 on StrategyQA and +3.9 on ARC-challenge.
- On GSM8K with PaLM-540B, self-consistency majority voting scored 74.4 versus 56.5 for greedy chain-of-thought decoding.
- In the self-consistency paper, plain majority vote (74.4) matched a normalised probability-weighted sum (74.1) and clearly beat an unnormalised weighted sum (59.9).
- Self-consistency accuracy rose with the number of sampled paths (tested at 1, 5, 10, 20 and 40), with most of the gain arriving within about 5 to 10 paths.
- Self-consistency beat beam search (26.9 versus 10.2 on AQuA with UL2-20B), sample-and-rank, and ensembles of 40 prompt permutations (27.7 versus 19.2 on GSM8K with LaMDA-137B).
- Self-consistency was robust to imperfect prompts: when a flawed prompt dropped greedy GSM8K accuracy from 17.1 to 14.9 on LaMDA-137B, self-consistency still reached 23.4.
- Combined with zero-shot chain-of-thought on PaLM-540B, self-consistency raised GSM8K accuracy from 43.0 to 69.2.
- The self-consistency paper found answer agreement correlates with accuracy, so the share of samples agreeing can serve as an uncertainty estimate.
- The main cost of self-consistency is compute: every question needs many sampled generations instead of one.

## How to apply it here
- Use self-consistency offline in evals: run a prompt five times per case and flag cases where answers disagree as weak or ambiguous.
- In a live chat on a small in-browser model, five or more generations per question are usually too slow; keep it for batch checks.
- Self-consistency fits tasks with one short final answer (a number, a label); it is hard to vote over free-form paragraphs.
- When samples disagree on a grounded question, treat it as a sign the retrieved notes may not cover it and prefer the "not covered" fallback.
