# Writing effective tools for agents

- Source: Writing effective tools for agents — with agents — https://anthropic.com/engineering/writing-tools-for-agents (accessed 2026-11-30)
- Publisher: Anthropic
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for meta-agent: agents are only as good as the tools and tool descriptions they get, and this article gives Anthropic's method for designing, evaluating and refining them.

## Key facts
- Anthropic's "Writing effective tools for agents" was published on September 11, 2025, by the Anthropic engineering team.
- Anthropic's tool-building loop is: build a quick prototype, run an evaluation on realistic tasks, then let an agent analyse the transcripts and improve the tools.
- Anthropic advises tool evaluations built from realistic, complex tasks that may need dozens of tool calls, each paired with a verifiable outcome.
- Tool evaluation verifiers should not be so strict that they reject correct answers over formatting or wording, and should not over-specify one expected tool path.
- Besides accuracy, Anthropic suggests tracking runtime, number of tool calls, token use and tool errors; many redundant calls can point to pagination or limit problems.
- Anthropic advises against simply wrapping every API endpoint as a tool; consolidating a multi-step workflow into one tool, such as schedule_event, works better.
- Anthropic recommends namespacing related tools with a service and resource prefix, such as asana_projects_search, and testing whether prefix or suffix naming works better.
- Tools should return meaningful context, favouring natural-language names over UUIDs and low-level identifiers.
- A response_format option (concise or detailed) lets agents choose output size; in Anthropic's example the concise form used 72 tokens against 206 for the detailed form.
- Claude Code caps tool responses at 25,000 tokens by default, so tools should paginate, filter and truncate with sensible defaults.
- Tool error messages should tell the agent how to fix the problem rather than return opaque error codes.
- Tool descriptions should be written as for a new hire, with unambiguous parameter names such as user_id rather than user, and strict input and output schemas.
- Anthropic recommends using held-out test sets when agents refine tools, to avoid overfitting the tools to the evaluation tasks.

## How to apply it here
- When an agent needs a new capability, prefer one well-described skill or script over several overlapping ones.
- Test agent and skill changes on a small set of real prompts and keep a few prompts back as a held-out check.
- Make scripts that skills call print short, fix-oriented error messages.
