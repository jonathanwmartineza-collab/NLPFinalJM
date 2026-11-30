# Evaluating AI agents: tasks, graders and pass@k versus pass^k

- Source: Demystifying evals for AI agents — https://anthropic.com/engineering/demystifying-evals-for-ai-agents (accessed 2026-11-30)
- Publisher: Anthropic (Engineering)
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for orchestrator: changing routing rules or expert prompts needs proof that answers got better; this article gives the vocabulary and the roadmap for agent evals.

## Key facts
- Anthropic's agent evals article was published on 9 January 2026 and defines an eval as an automated test that gives an AI an input and grades the output.
- In agent evals, a task is one test with inputs and success criteria, a trial is one attempt at it, and a transcript is the full record of a trial including tool calls and reasoning.
- In agent evals, the outcome is the final state of the environment, for example whether a reservation really exists, which matters more than what the agent says it did.
- Agent eval graders come in three types: code-based (fast, cheap, objective but brittle), model-based (flexible but non-deterministic and needing calibration) and human (gold standard but slow and expensive).
- Capability evals should start with a low pass rate to leave room to improve, while regression evals should stay near 100% and catch drift.
- pass@k is the chance of at least one success in k attempts; pass^k is the chance that all k attempts succeed.
- The agent evals article's example: a 75% per-trial success rate gives about 42% pass^k over three trials, so consistency for users is much lower than single-try success.
- The agent evals article says 20 to 50 simple tasks drawn from real failures are a good start, because early changes have large effects.
- The agent evals article says a good task is unambiguous: two domain experts should reach the same pass or fail verdict, and a reference solution should prove it is solvable.
- The agent evals article says a task scoring 0% across 100 trials more likely signals a broken task than an incapable agent.
- The agent evals article advises grading what the agent produced, not the exact steps it took, and giving partial credit for multi-part tasks.
- The agent evals article says LLM judges should be calibrated against humans, allowed to answer Unknown, and used one judge per dimension.
- For research agents, the article suggests grading groundedness (claims supported by sources), coverage of key facts, and source quality.
- The agent evals article says each trial should start from a clean, isolated environment, because shared state causes correlated failures and inflated scores.

## How to apply it here
- Keep a small regression set of real visitor questions per expert and re-run it after every prompt or knowledge change.
- Grade answers on groundedness: every claim should trace to a cited note, and an honest "the notes don't cover this" should pass.
