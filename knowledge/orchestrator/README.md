# Knowledge index: orchestrator

Read this index first, then the notes that fit the task. Name the notes you used in your answer.

## Quick reference
- Route to 2–6 experts; parallel first; wait only on real dependencies.
- Red team is mandatory for money, security, architecture, legal and release decisions.
- Synthesis: recommendation · why · who contributed · risks · next steps.
- Ask at most one question, only when a wrong guess is expensive.
- NLP final: route NLTK work to nltk-expert, spaCy to spacy-expert, the live box to pyodide-engineer, the Python build to python-build-engineer, and the verdict to nlp-evaluator.

## Notes
- [Workflow patterns for agentic systems](agent-workflow-patterns.md): when choosing between one expert, routing, a parallel round or a review loop
- [Delegating to parallel subagents](multi-agent-delegation.md): when sizing a request, writing briefs or deciding how many experts to start
- [Context engineering for agents: attention budget, retrieval and sub-agents](context-engineering-for-agents.md): Deciding what context each expert sees; sub-agent summaries.
- [Writing effective tools for agents](writing-tools-for-agents.md): Writing clear tool or expert descriptions and evaluating them.
- [Prompting agentic systems: chaining, subagents, parallel calls and long tasks](prompting-agentic-systems.md): When to chain, delegate to subagents or run tools in parallel.
- [Why multi-agent LLM systems fail: the MAST taxonomy](multi-agent-failure-taxonomy.md): Diagnosing why a multi-agent run failed (MAST taxonomy).
- [Evaluating AI agents: tasks, graders and pass@k versus pass^k](evals-for-agents.md): Building evals for routing or prompt changes; pass@k vs pass^k.
- [ReAct: interleaving reasoning and tool actions](react-reasoning-and-acting.md): Grounding answers with tool steps; step limits and fallbacks.
- [Self-consistency: sampling several reasoning paths and voting](self-consistency-voting.md): Whether several attempts plus a majority vote is worth it.
- [LLM-as-a-judge: agreement with humans and known biases](llm-as-a-judge.md): Using a model as reviewer or judge; correcting its biases.
- [Self-Refine: the draft, feedback, revise loop](self-refine-review-loop.md): Designing a draft-review-revise loop and its round limit.
- [Multiagent debate for factuality and reasoning](multiagent-debate.md): Resolving disagreement between experts by a debate round.
- [Claude Code agents and skills](../_shared/claude-code-agents-skills.md)
- [One-shot prompting](../_shared/one-shot-prompting.md)
- [Web and LLM application security](../_shared/llm-and-web-security.md)
- [NLP final architecture](../_shared/nlp-final-architecture.md)
- [This website: how to use the experts and where their answers come from](../_shared/this-site-how-answers-work.md): grounded answers, sources, getting started, troubleshooting.
- [This website: privacy note](../_shared/this-site-privacy.md): what stays on the device, what the site stores, the model download.
- [This website: the NLP Lab](../_shared/this-site-nlp-lab.md): what NLTK and spaCy do here and where each runs.
- [This website: the on-device AI models](../_shared/this-site-models.md): Quality and Lite tiers, sizes, licences.

Maintained by the knowledge-curator (source-notes skill). Last reviewed 2026-11-30.
