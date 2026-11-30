# Self-Refine: the draft, feedback, revise loop

- Source: Self-Refine: Iterative Refinement with Self-Feedback (arXiv:2303.17651) — https://ar5iv.labs.arxiv.org/html/2303.17651 (accessed 2026-11-30)
- Publisher: arXiv (ar5iv rendering), paper from Carnegie Mellon University and Allen Institute for AI researchers
- Licence: unconfirmed · Copy in repo: link only

Why this matters for orchestrator: the evaluator-optimizer pattern (one pass builds, a review improves it) is studied directly in Self-Refine, including when the loop helps, how many rounds pay off and when it fails.

## Key facts
- Self-Refine has the same language model write a draft, give feedback on it, and rewrite it from that feedback, repeating as needed, with no extra training or supervised data.
- Self-Refine asks for feedback that is actionable (suggests a concrete change) and specific (points to the exact part of the output).
- The Self-Refine refine prompt includes the history of earlier drafts and feedback so the model avoids repeating mistakes.
- Self-Refine stops at a fixed number of steps or when the feedback gives a stop signal such as a score, with a maximum of 4 iterations in the paper.
- Across 7 tasks, Self-Refine improved task performance by about 20% absolute on average over one-shot generation.
- Self-Refine's largest gain was on dialogue responses, where preference for the strongest model's output rose from 25.4% to 74.6%.
- Self-Refine gave essentially no gain on math reasoning, because the model usually judged its own flawed reasoning as correct; one model's feedback said all was fine in about 94% of cases.
- In Self-Refine ablations, specific actionable feedback beat generic feedback, which beat no feedback; sentiment reversal scored 43.2 versus 31.2 versus 0.
- Self-Refine gains are largest in the first iterations and then diminish; constrained generation went from 29.0 to 40.3 to 46.7 to 49.7 over three refinements.
- Humans preferred one Self-Refine output over all four of four independent samples, so the gain comes from feedback-guided revision, not just more candidates.
- Self-Refine did not work with the weaker 13-billion-parameter Vicuna model, which could not produce feedback in the required format.
- In failed Self-Refine cases, 33% had feedback pointing to the wrong location, 61% suggested an inappropriate fix, and 6% had a refiner that ignored good feedback.

## How to apply it here
- Cap review loops at one or two rounds; most of the benefit arrives early.
- Make reviewer feedback specific and actionable (which file, which line, what change), never "looks fine" or "improve quality".
- Do not rely on a model to self-check math or facts; check against tests, sources or a reference instead.
