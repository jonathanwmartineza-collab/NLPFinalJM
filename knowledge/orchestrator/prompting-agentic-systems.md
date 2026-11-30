# Prompting agentic systems: chaining, subagents, parallel calls and long tasks

- Source: Prompting best practices (Chain complex prompts and agentic systems sections) — https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/chain-prompts (accessed 2026-11-30)
- Publisher: Anthropic (Claude Platform Docs)
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for orchestrator: the director chains steps, fans out to experts and runs long builds; this official page gives current guidance on when to chain, when to delegate and how to keep state across sessions.

## Key facts
- The Claude prompting guide says explicit prompt chaining, meaning sequential API calls, is still useful when you need to inspect intermediate outputs or enforce a specific pipeline.
- The common chaining pattern in the Claude prompting guide is self-correction: generate a draft, have Claude review it against criteria, then have Claude refine it from the review.
- The Claude prompting guide says each chained step is a separate API call so you can log, evaluate or branch at any point.
- The Claude prompting guide says recent Claude models orchestrate subagents natively, and advises defining subagent tools with clear descriptions, letting Claude orchestrate, and watching for overuse.
- The Claude prompting guide warns that some models spawn subagents when a direct approach is enough, such as using subagents for code exploration where one grep would do.
- The Claude prompting guide's sample rule: use subagents for parallel tasks, isolated context or independent workstreams; work directly for simple tasks, sequential steps, single-file edits or shared context.
- The Claude prompting guide says independent tool calls should run in parallel, but calls whose parameters depend on earlier results must not, and placeholders or guessed parameters must never be used.
- The Claude prompting guide says to tell Claude when the harness compacts context, so it saves progress to memory and does not stop a task early over token budget.
- For multi-window work, the Claude prompting guide suggests a first window that sets up tests and setup scripts, then iterating on a to-do list in later windows.
- The Claude prompting guide recommends JSON for structured state such as test status, freeform text for progress notes, and git for checkpoints across sessions.
- The Claude prompting guide's autonomy guidance: act freely on local reversible actions, but ask before destructive, hard-to-reverse or externally visible actions such as force-pushing or sending messages.
- The Claude prompting guide's anti-hallucination sample says never speculate about code you have not opened, and read a referenced file before answering.
- For research, the Claude prompting guide suggests defining success criteria, verifying across multiple sources, and tracking competing hypotheses with confidence levels in notes.

## How to apply it here
- Use a draft, review, refine chain for anything going to the red-team gate, with each step's output saved so it can be checked.
- Before fanning out, apply the guide's rule: a single-file fix goes to one expert, not a parallel round.
- Keep long builds resumable with a status file, a test list and commits, so a new session can pick up from the filesystem.
