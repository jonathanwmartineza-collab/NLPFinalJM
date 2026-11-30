# ReAct: interleaving reasoning and tool actions

- Source: ReAct: Synergizing Reasoning and Acting in Language Models (arXiv:2210.03629) — https://arxiv.org/pdf/2210.03629 (accessed 2026-11-30)
- Publisher: arXiv (paper published at ICLR 2023)
- Licence: unconfirmed · Copy in repo: link only

Why this matters for orchestrator: ReAct is the original pattern behind agents that think, call a tool, read the result and think again; it explains why grounding answers in looked-up evidence cuts hallucination.

## Key facts
- ReAct prompts a frozen language model with few-shot examples that interleave thoughts, actions and environment observations, so reasoning guides actions and actions feed new information back into reasoning.
- ReAct thoughts are free-form language steps that do not change the environment but update the context, for example decomposing a goal, tracking progress or handling an exception.
- For HotpotQA and FEVER, ReAct used a simple Wikipedia API with three actions: search[entity], lookup[string] and finish[answer].
- On HotpotQA, chain-of-thought failures were 56% hallucination, and chain-of-thought had a 14% false-positive rate versus 6% for ReAct, so ReAct answers were more grounded.
- The main ReAct weakness on HotpotQA was reasoning error (47% of its failures, including repetitive loops), and uninformative search results caused another 23%.
- ReAct can be combined with self-consistency: fall back from ReAct to CoT-SC if no answer comes within 7 steps on HotpotQA or 5 on FEVER.
- ReAct can also switch the other way: if the CoT-SC majority answer appears in fewer than half the samples, low confidence triggers ReAct to look up evidence.
- The ReAct and CoT-SC combinations matched 21-sample CoT-SC performance with only 3 to 5 samples.
- On ALFWorld, the best ReAct prompt reached 71% success versus 45% for acting without reasoning and 37% for the BUTLER imitation-learning baseline.
- On WebShop, ReAct reached a 40.0% success rate versus 30.1% for acting only, while expert humans reached 59.6%.
- Fine-tuning on 3,000 correct ReAct trajectories let an 8-billion-parameter PaLM beat all prompting methods on the 62-billion-parameter PaLM.
- The ReAct paper notes that prompting-only ReAct performed worst among prompting methods at smaller model scales.
- The ReAct paper showed a human editing a couple of thoughts could redirect the agent to success, which makes ReAct traces inspectable.

## How to apply it here
- Ask experts to show evidence steps (file read, test run, page fetched) before conclusions, so the synthesis can check them.
- Set a step limit on any tool loop and a fallback when it is hit, as ReAct does with its 7-step and 5-step limits.
- Expect small in-browser models to follow multi-step tool loops poorly; prefer one retrieval step followed by an answer.
