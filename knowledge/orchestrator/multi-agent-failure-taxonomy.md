# Why multi-agent LLM systems fail: the MAST taxonomy

- Source: Why Do Multi-Agent LLM Systems Fail? (arXiv:2503.13657v3) — https://arxiv.org/html/2503.13657v3 (accessed 2026-11-30)
- Publisher: arXiv (paper from UC Berkeley researchers)
- Licence: CC BY-NC-ND 4.0 · Copy in repo: link only

Why this matters for orchestrator: a studio director running many experts needs to know how multi-agent systems actually break; MAST is a measured taxonomy of those failures with checks that prevent them.

## Key facts
- The MAST study annotated 1,642 execution traces from 7 open-source multi-agent systems, including ChatDev, MetaGPT, HyperAgent, AppWorld, AG2 MathChat, Magentic-One and OpenManus.
- The MAST paper reports failure rates between 41% and 86.7% across the seven state-of-the-art open-source multi-agent systems it studied.
- Human annotators of the MAST taxonomy reached a Cohen's kappa of 0.88; an LLM-as-a-judge annotator reached 94% accuracy and a kappa of 0.77.
- MAST groups 14 failure modes into 3 categories: system design issues, inter-agent misalignment, and task verification.
- MAST system design failures include disobeying the task specification (11.8%), step repetition (15.7%), loss of conversation history (2.8%) and being unaware of termination conditions (12.4%).
- MAST disobey role specification (1.5%) means an agent does not keep to its assigned role's responsibilities, for example acting like another agent.
- MAST inter-agent misalignment failures include conversation reset (2.2%), failing to ask for clarification (6.8%), task derailment (7.4%), information withholding (0.85%) and ignoring another agent's input (1.9%).
- MAST reasoning-action mismatch (13.2%) means an agent's actions contradict its own stated reasoning.
- MAST task verification failures are premature termination (6.2%), no or incomplete verification (8.2%) and incorrect verification (9.1%).
- In the MAST ChatDev case study, giving the CEO agent the final say on termination raised task success by 9.4%, and adding a high-level objective verification step raised it by 15.6%.
- The MAST authors conclude that many failures come from system design, coordination and verification rather than base-model limits, and that tactical prompt fixes gave inconsistent results.
- The MAST authors say existing verifiers often do only superficial checks, and call for multi-level verification suited to the domain, such as test coverage for code.
- MAST proposes structural fixes: standardized communication protocols, confidence thresholds before acting, and better memory and state management.

## How to apply it here
- Give every multi-expert run an explicit termination rule and one owner of the final verdict, which targets the two biggest MAST design failures.
- Make the final synthesis verify against the original request, not just collect expert outputs, to avoid incomplete or incorrect verification.
- Tell experts to ask one question when the brief is unclear rather than guess, which addresses the fail-to-ask-for-clarification mode.
