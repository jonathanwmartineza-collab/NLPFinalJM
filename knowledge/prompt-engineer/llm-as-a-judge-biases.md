# LLM-as-a-judge: grading prompts with a model, and its biases

- Source: Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena (arXiv 2306.05685v4) — https://arxiv.org/html/2306.05685v4 (accessed 2026-11-30)
- Publisher: arXiv (Cornell University)
- Licence: arXiv.org perpetual non-exclusive license · Copy in repo: link only

Why this matters for prompt-engineer: proving one prompt beats another at scale usually means a model grades the outputs; this paper measures how far a model judge agrees with humans and which biases must be controlled.

## Key facts
- MT-Bench is a benchmark of 80 open-ended, multi-turn questions in 8 categories: writing, roleplay, extraction, reasoning, math, coding, STEM knowledge, and humanities and social science knowledge.
- Chatbot Arena is a crowdsourced platform where users ask two anonymous models the same question and vote for the better answer; the paper reports about 30K votes collected in one month.
- The LLM-as-a-judge paper defines three judging formats: pairwise comparison (pick the better of two or a tie), single-answer grading (score one answer) and reference-guided grading (compare against a reference solution, mainly for math).
- LLM-as-a-judge position bias: when answer order was swapped, GPT-4 gave a consistent verdict in only 65.0% of cases, GPT-3.5 in 46.2% and Claude-v1 in 23.8%.
- LLM-as-a-judge verbosity bias: in a "repetitive list" test that padded an answer with repeated content, Claude-v1 and GPT-3.5 judges were fooled 91.3% of the time versus 8.7% for GPT-4.
- LLM-as-a-judge self-enhancement bias: GPT-4 rated its own answers about 10% higher than humans did and Claude-v1 about 25% higher, though the authors could not conclusively confirm this bias.
- LLM judges grading math and reasoning can be misled by a flawed answer under review even when the judge can solve the problem on its own.
- A position-bias mitigation from the LLM-as-a-judge paper: run each pairwise comparison in both orders and count a win only if the same answer is preferred both times.
- Few-shot examples in the judge prompt raised GPT-4 position consistency from 65.0% to 77.5%.
- Chain-of-thought judging cut GPT-4 failures on math grading from 14 of 20 to 6 of 20, and reference-guided judging cut them from 14 of 20 (70%) to 3 of 20 (15%).
- On non-tied MT-Bench votes, GPT-4 as judge agreed with human experts 85% of the time, higher than the 81% agreement between humans.

## How to apply it here
- When comparing two prompt versions with a model judge, always judge both orders and report ties when the verdict flips.
- Give the judge a reference answer or the source notes for factual questions; reference-guided grading was far more reliable than unaided grading.
- Penalise length explicitly in the judging rubric, since weaker judges reward padded answers.
- Spot-check a sample of judge verdicts by hand before trusting the totals, and use a different model family as judge where possible.
