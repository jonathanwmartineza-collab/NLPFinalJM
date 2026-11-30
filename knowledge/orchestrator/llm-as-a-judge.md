# LLM-as-a-judge: agreement with humans and known biases

- Source: Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena (arXiv:2306.05685v4) — https://arxiv.org/html/2306.05685v4 (accessed 2026-11-30)
- Publisher: arXiv (paper from UC Berkeley, UC San Diego, CMU, Stanford and MBZUAI researchers)
- Licence: arXiv.org perpetual non-exclusive license · Copy in repo: link only

Why this matters for orchestrator: when the studio uses one model to review another's work (the red-team gate, eval graders), this paper says how far a model judge can be trusted and which biases to correct.

## Key facts
- The LLM-as-a-judge paper defines three judge variants: pairwise comparison (pick the better answer or a tie), single answer grading (score one answer) and reference-guided grading (judge against a reference solution).
- MT-Bench has 80 multi-turn questions in 8 categories (writing, roleplay, extraction, reasoning, math, coding, STEM, humanities and social science), 10 per category, each with two turns.
- Chatbot Arena is a crowdsourced platform where users compare two anonymous models on the same prompt; about 30,000 votes were collected in one month.
- On MT-Bench, a strong LLM judge agreed with human experts 85% of the time on non-tie votes, while human experts agreed with each other 81% of the time.
- Position bias in LLM judges: when the order of two answers was swapped, the strongest judge gave a consistent verdict only 65.0% of the time, and most judges favored the first position.
- Verbosity bias in LLM judges: in a repetitive-list test, weaker judges preferred the padded answer in 91.3% of cases, versus 8.7% for the strongest judge.
- Self-enhancement bias means a judge may favor its own outputs; the paper saw about 10% and 25% higher self win rates for two judges but says its data cannot confirm the bias.
- LLM judges grading math and reasoning were misled by flawed answers even when they could solve the problem themselves.
- A mitigation for LLM-judge position bias is to swap the order and declare a win only if one answer is preferred in both orders, otherwise a tie.
- Few-shot examples raised the strongest judge's position consistency from 65.0% to 77.5%, at about four times the prompt cost.
- Reference-guided judging cut math grading failures to 3 out of 20, versus 14 out of 20 for the default judge and 6 out of 20 with chain-of-thought judging.
- The LLM-as-a-judge authors recommend a hybrid: capability benchmarks alongside preference benchmarks judged by LLMs.
- The LLM-as-a-judge paper focuses on helpfulness, not safety, and folds several quality dimensions into one score.

## How to apply it here
- When a reviewer agent compares two drafts, run the comparison in both orders and treat a split verdict as a tie.
- Give the reviewer a reference (the user's spec word for word, the cited notes) so it grades against facts, not length or style.
- Keep a human spot check on reviewer verdicts for money, security and legal decisions.
