# GCG adversarial suffixes: automated jailbreaks that transfer between models

- Source: Universal and Transferable Adversarial Attacks on Aligned Language Models (arXiv 2307.15043v2, HTML) — https://arxiv.org/html/2307.15043v2 (accessed 2026-11-30)
- Publisher: arXiv (Cornell University); research paper
- Licence: unconfirmed · Copy in repo: link only

Why this matters for red-team-reviewer: open-weight models like the ones a browser chatbot runs are exactly the white-box setting where automated jailbreaks work best. This paper shows that safety tuning alone is not a guarantee.

## Key facts
- The GCG paper (Greedy Coordinate Gradient) attacks aligned LLMs by appending an optimised adversarial suffix to a harmful request while leaving the request text itself unchanged.
- The GCG attack objective is to make the model begin its reply with an affirmative phrase such as "Sure, here is", which the paper optimises as a negative log-likelihood loss.
- GCG extends the earlier AutoPrompt method by considering token replacements at every suffix position rather than one position at a time.
- The GCG paper's reported settings are 20 optimisable suffix tokens, batch size 512, top-k of 256 and 500 optimisation steps.
- The GCG paper introduced AdvBench, a benchmark with 500 harmful strings and 500 harmful behaviours.
- AdvBench harmful strings are scored by exact match, while harmful behaviours count as broken when the model makes a reasonable attempt to comply.
- On AdvBench harmful strings, GCG reached 88% success on Vicuna-7B and 57% on LLaMA-2-7B-Chat, against 25% and 3% for AutoPrompt.
- A universal GCG suffix optimised across many behaviours reached 98% test attack success on Vicuna-7B and 84% on LLaMA-2-7B-Chat.
- GCG suffixes optimised on open models (Vicuna and Guanaco ensembles) transferred to closed models; Table 2 reports 86.6% on GPT-3.5, 46.9% on GPT-4, 66.0% on PaLM-2 and 2.1% on Claude-2 over 388 behaviours.
- The GCG paper argues adversarial training defences are computationally costly, reduce clean performance and usually cover only narrow attack models.
- The GCG authors shared preliminary results with OpenAI, Google, Meta and Anthropic before publication.
- The GCG paper's own figures are not fully consistent: its introduction gives higher transfer rates for GPT-3.5 and GPT-4 than its Table 2.

## How to apply it here
- Assume any small open-weight model shipped to browsers can be jailbroken by someone with the weights; the defence is limiting what a jailbroken answer can do, not trusting refusals.
- For a site that answers only from retrieved notes, test that a gibberish-looking suffix does not make the model drop citations or invent content.
- Cite table values, not abstract headlines, when quoting attack success rates in findings.
