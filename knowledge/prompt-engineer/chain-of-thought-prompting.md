# Chain-of-thought prompting: what it is and when it helps

- Source: Chain-of-Thought Prompting Elicits Reasoning in Large Language Models (arXiv 2201.11903) — https://arxiv.org/pdf/2201.11903 (accessed 2026-11-30)
- Publisher: arXiv (Cornell University); paper presented at NeurIPS 2022
- Licence: unconfirmed · Copy in repo: link only

Why this matters for prompt-engineer: "think step by step" is the most common prompting advice; the paper that introduced chain-of-thought shows where it helps, where it does not, and why small models can get worse with it.

## Key facts
- The chain-of-thought paper defines a chain of thought as a series of intermediate natural-language reasoning steps that lead to the final output.
- Chain-of-thought prompting, as introduced, is a few-shot method: the exemplars in the prompt show the question, worked reasoning steps, and then the answer.
- For math word problems, the chain-of-thought authors hand-wrote eight few-shot exemplars with reasoning and reused them across arithmetic benchmarks (four exemplars for AQuA).
- The chain-of-thought paper tested arithmetic (GSM8K, SVAMP, ASDiv, AQuA, MAWPS), commonsense (CSQA, StrategyQA, date, sports, SayCan) and symbolic tasks (last-letter concatenation, coin flip).
- With chain-of-thought prompting, PaLM 540B reached about 57% on GSM8K versus about 18% with standard prompting, beating a fine-tuned GPT-3 175B with a verifier (about 33%).
- Chain-of-thought gains in the paper appeared only at roughly 100B parameters and above; smaller models wrote fluent but illogical chains and often scored worse than with standard prompting.
- In the chain-of-thought ablations on LaMDA 137B and GSM8K, equation-only prompts scored 5.4% versus 14.3% for full natural-language reasoning.
- The chain-of-thought ablations showed that extra tokens alone (outputting dots) and reasoning written after the answer both performed about the same as standard prompting, so the reasoning must come before the answer.
- Chain-of-thought prompting beat standard prompting across different exemplar writers and styles, though accuracy still varied by annotator.
- On symbolic tasks, chain-of-thought helped length generalisation: PaLM 540B reached about 63% on four-word last-letter concatenation versus near 0% with standard prompting.
- The chain-of-thought authors note that a correct final answer can come from flawed reasoning, and reasoning chains can be factually unreliable.

## How to apply it here
- Ask for reasoning before the final answer, never after it; the ablation shows post-hoc reasoning adds nothing.
- On very small models (around 1B to 4B parameters), test whether step-by-step reasoning helps or hurts on your own case set before adopting it, because the paper saw gains only at large scale.
- For short grounded answers from retrieved notes, a visible reasoning chain spends scarce context; prefer a direct answer with citations unless the eval shows a gain.
- Write exemplar reasoning in plain language; equations or fragments alone were much weaker.
