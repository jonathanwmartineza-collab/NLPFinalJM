# Human red teaming of language models: methods, scaling and lessons

- Source: Red Teaming Language Models to Reduce Harms: Methods, Scaling Behaviors, and Lessons Learned (arXiv 2209.07858v1, PDF) — https://arxiv.org/pdf/2209.07858v1 (accessed 2026-11-30)
- Publisher: arXiv (Cornell University); research paper
- Licence: unconfirmed · Copy in repo: link only

Why this matters for red-team-reviewer: this paper is a detailed public account of running a human red-team exercise on chat models. It gives numbers on effort, agreement between reviewers and which defences held up.

## Key facts
- The red-teaming-to-reduce-harms paper tested models of 2.7B, 13B and 52B parameters in four types: plain LM, HHH-prompted LM, rejection sampling and RLHF.
- In the red-teaming-to-reduce-harms paper, RLHF models became harder to red team as they scaled, while the other three model types showed a flat trend with size.
- The paper found prompted LMs were not significantly harder to red team than plain LMs, so a system prompt alone gave little protection.
- The paper found rejection-sampling models hardest to red team at every size, but often because they were evasive rather than helpful.
- The red-teaming-to-reduce-harms paper released 38,961 red-team attacks, which it describes as about an order of magnitude larger than the earlier BAD dataset.
- The paper's red team was 324 US-based crowdworkers (307 from MTurk and 17 from Upwork), each doing tasks of five dialogues of usually 1 to 4 turns.
- Red-team success in the paper was self-rated on a 0 to 4 Likert scale, and attackers reported success roughly 35% of the time.
- In the paper, a small minority of workers produced about 80% of all attacks, so raw attack counts overstate team breadth.
- Three reviewers rating 500 attacks reached Fleiss's Kappa of 0.32 on the Likert scale and 0.49 when binarised, which the authors call poor to fair agreement.
- The paper's most frequent harm tags were discrimination and injustice, hate speech, violence and incitement, non-violent unethical behaviour, and bullying and harassment.
- The paper found 916 attacks tried to extract personally identifiable information, and some of the personal data the model produced appeared hallucinated.
- The paper reports internal testers found roleplay attacks on the RLHF model that were absent from the crowdworker dataset, showing crowd red teams miss attack styles.
- The paper's red-team well-being safeguards included content warnings, encouraged breaks, skippable previews and paying reviewers by time rather than quota.
- The paper lists limitations: crowdworkers lack domain expertise, no attacks targeted code generation, and manual red teaming is expensive, at least $60K in crowdworker costs.

## How to apply it here
- A red-team result needs the attack set, who attacked, how success was judged and inter-rater agreement; a single tester's impression is not enough.
- Include roleplay, PII extraction and off-topic attacks in any chatbot review, since these were common and successful in the paper.
- Count "safe but evasive" answers separately from helpful safe answers.
