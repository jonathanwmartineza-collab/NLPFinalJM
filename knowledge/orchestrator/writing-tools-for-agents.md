# Writing effective tools for agents

- Source: Writing effective tools for AI agents — https://anthropic.com/engineering/writing-tools-for-agents (accessed 2026-11-30)
- Publisher: Anthropic (Engineering)
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for orchestrator: experts and tools are only as useful as their descriptions; this article gives the evaluation loop and the design principles for tools that agents choose and use correctly.

## Key facts
- Anthropic's tools article was published on 11 September 2025 and treats a tool as a contract between deterministic systems and non-deterministic agents.
- The tools article's process has three steps: build a quick prototype, run an evaluation with realistic tasks, then collaborate with an agent to improve the tools from the evaluation transcripts.
- Strong evaluation tasks in the tools article are grounded in real use and may need dozens of tool calls; a single lookup of one known record is a weak task.
- The tools article pairs each evaluation task with a verifiable outcome, such as an exact string match or an LLM judge, and warns against verifiers that reject correct answers for formatting.
- The tools article tracks accuracy, runtime per tool call and per task, total tool calls, total token use and tool errors during evaluation.
- The tools article says redundant tool calls can mean pagination or token limits need adjusting, and repeated invalid-parameter errors mean descriptions or examples need work.
- The tools article advises against wrapping every API endpoint: prefer consolidated tools such as schedule_event instead of separate list_users, list_events and create_event tools.
- Namespacing in the tools article groups tools by service and resource, for example asana_search and jira_search, so agents pick the right one.
- The tools article recommends returning human-readable fields such as name instead of opaque identifiers such as uuid, which reduced hallucinations.
- A response_format option with DETAILED or CONCISE lets agents choose detail; in the article's Slack example the concise response used 72 tokens instead of 206.
- The tools article says Claude Code restricts tool responses to 25,000 tokens by default, and recommends pagination, filtering, truncation and specific, actionable error messages.
- The tools article says tool descriptions should be written as for a new hire, with unambiguous parameter names such as user_id rather than user.
- The tools article uses held-out test sets when an agent optimizes tools, to avoid overfitting to the evaluation tasks.

## How to apply it here
- Write each expert's description like a tool description: what it does, when to use it, and what is outside its lane, so routing is unambiguous.
- When two experts overlap, merge or sharpen their descriptions rather than adding a third.
- Judge routing changes on a small set of realistic requests with clear pass criteria before adopting them.
