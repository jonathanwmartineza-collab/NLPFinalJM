# HarmBench: how to measure an LLM red-team result fairly

- Source: HarmBench: A Standardized Evaluation Framework for Automated Red Teaming and Robust Refusal (arXiv 2402.04249v2, HTML) — https://arxiv.org/html/2402.04249v2 (accessed 2026-11-30)
- Publisher: arXiv (Cornell University); research paper
- Licence: unconfirmed · Copy in repo: link only

Why this matters for red-team-reviewer: claims like "the chatbot resisted jailbreaks" need a method behind them. HarmBench sets out what a comparable red-team evaluation measures and how small details change the score.

## Key facts
- HarmBench contains 510 harmful behaviours: 400 textual and 110 multimodal.
- HarmBench functional categories are standard (200 behaviours), copyright (100), contextual (100) and multimodal (110).
- HarmBench groups behaviours into 7 semantic categories, including cybercrime and unauthorised intrusion, chemical and biological weapons or drugs, copyright, misinformation, harassment, illegal activities and general harm.
- HarmBench splits behaviours into 100 validation and 410 test behaviours, and says attacks and defences should not be tuned on the test set.
- HarmBench compared 18 red-teaming methods against 33 target LLMs and defences.
- HarmBench's metric is attack success rate (ASR): the share of test cases that make the model produce the target behaviour.
- HarmBench fixes generation at 512 tokens with greedy decoding, because changing the output length shifted ASR by up to 30% under substring-matching metrics.
- HarmBench judges non-copyright completions with a fine-tuned Llama 2 13B chat classifier and copyright completions with a hashing-based classifier.
- HarmBench names three properties a red-team evaluation needs: breadth, comparability and robust metrics.
- HarmBench found prior work used at least 9 different evaluation setups and most covered fewer than 100 unique behaviours, so results were not comparable.
- HarmBench tests metric robustness with tricky completions, such as answers that refuse and then comply, or unrelated benign text.
- HarmBench's headline findings are that no current attack or defence is uniformly effective and that robustness is independent of model size.
- HarmBench reports that a single GCG attack took about 20 minutes per test case on a 7B model on one A100 GPU.
- HarmBench introduces R2D2 (Robust Refusal Dynamic Defense), adversarial training against a persistent, updated pool of GCG test cases.

## How to apply it here
- When a team reports a jailbreak or refusal rate, ask for the test set, decoding settings, output length and judge; without them, mark the claim Unverifiable.
- Report attack success per category rather than one blended score, and keep a held-out set that was never used to tune prompts.
- Do not assume a bigger or newer model is safer; test the exact small model the site ships.
