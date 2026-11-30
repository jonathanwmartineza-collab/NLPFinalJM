# Claude Code hooks: events, matchers, exit codes and agent hooks

- Source: Hooks reference — https://code.claude.com/docs/en/hooks (accessed 2026-11-30; read to about 100,000 of 109,549 characters)
- Publisher: Anthropic
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for meta-agent: hooks are the only guaranteed way to enforce a rule around an agent or skill, and agents and skills can carry their own hooks in frontmatter.

## Key facts
- Claude Code hooks are configured as event, then matcher group, then a list of hook handlers, in settings files, plugin hooks/hooks.json, skill frontmatter or subagent frontmatter.
- Claude Code hook handler types are command, http, mcp_tool, prompt (a single-turn model check) and agent (an experimental subagent with Read, Grep and Glob).
- Claude Code hook default timeouts are 600 seconds for command, http and mcp_tool handlers, 30 seconds for prompt handlers and 60 seconds for agent handlers.
- Hook entries from user, project, local, managed and plugin settings merge rather than replace one another, matching hooks run in parallel, and identical handlers run once.
- A Claude Code hook matcher of "*", "" or no matcher matches everything; a value of only letters, digits, _, -, space, comma or | is an exact name list; any other character makes it an unanchored JavaScript regex.
- Hook matchers for MCP tools use the name mcp__<server>__<tool>; a bare mcp__memory matches nothing, so mcp__memory__.* is needed to match a whole server.
- A Claude Code command hook exiting with code 0 succeeds and its stdout JSON is applied; exit code 2 is a blocking error whose stderr is fed back to Claude; any other code, including 1, is a non-blocking error.
- A Claude Code PreToolUse hook that exits with code 2 blocks the tool call; a Stop or SubagentStop hook that exits 2 prevents stopping so Claude continues.
- A Claude Code PreToolUse hook can return permissionDecision allow, deny, ask or defer, plus permissionDecisionReason, updatedInput and additionalContext.
- Hook additionalContext is limited to 10,000 characters per string, and the docs advise writing it as factual statements because imperative text can trigger prompt-injection defences.
- Hooks in subagent frontmatter run only while that subagent is active, and a Stop hook declared there is converted to SubagentStop.
- Hooks in skill frontmatter register when the skill is invoked and stay for the rest of the session; once: true removes such a hook after its first successful run.
- Project skill and subagent hooks follow workspace trust rules, so they do not run until the folder's trust dialog is accepted.
- Most Claude Code hooks fail open: a hook that fails, times out or cannot start lets the action proceed unless the hook sets onFailure to block.
- The Claude Code docs advise using the permission system, not hooks, for hard allow or deny rules, because the hook if filter is best-effort.

## How to apply it here
- When an agent must never do something, prefer a permissions deny rule or a PreToolUse hook over a sentence in its prompt.
- Keep hooks in agent or skill frontmatter short and deterministic, and quote ${CLAUDE_PROJECT_DIR} paths to scripts.
- Remember that frontmatter hooks need workspace trust, so a validator should not assume they ran in headless checks.
