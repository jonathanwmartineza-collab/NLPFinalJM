# Claude Code permissions: modes and allow, ask and deny rules

- Source: Configure permissions — https://code.claude.com/docs/en/permissions (accessed 2026-11-30)
- Publisher: Anthropic
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for meta-agent: an agent's tools list says what it may use, but permission rules decide what runs without asking, so least-privilege agents need both.

## Key facts
- Claude Code permission rules come in three lists, allow, ask and deny, and are evaluated in the order deny, then ask, then allow; the first match wins regardless of how specific a rule is.
- In Claude Code, an allow rule cannot carve an exception out of a deny rule: a broad deny such as Bash(aws *) blocks a call even if Bash(aws s3 ls) is allowed.
- A Claude Code deny rule naming a bare tool, such as Bash, removes the tool from Claude's context entirely, while a scoped rule such as Bash(rm *) leaves the tool available and blocks only matching calls.
- Claude Code permission rules are enforced by Claude Code, not by the model; instructions in a prompt or CLAUDE.md do not change what is allowed.
- Claude Code permission modes are default (labelled Manual), acceptEdits, plan, auto, dontAsk and bypassPermissions.
- Claude Code acceptEdits mode auto-accepts file edits and common filesystem commands such as mkdir, touch, mv and cp inside the working directory or additionalDirectories.
- Claude Code plan mode lets Claude read files and run read-only shell commands but not edit source files.
- Claude Code bypassPermissions mode skips prompts, even for protected paths such as .git and .claude, and the docs say to use it only in isolated containers or VMs.
- Claude Code permission rules use the form Tool or Tool(specifier); a * in a Bash rule matches any text, and the docs say to put it after the subcommand, as in Bash(git log *).
- Read and Edit permission rules use gitignore-style paths: //path is absolute, ~/path is from home, /path is relative to the settings file's source, and plain path is relative to the current directory.
- Claude Code only checks file permissions against Edit(path) and Read(path) rules; Write(path), NotebookEdit(path) and Glob(path) rules are accepted but never match.
- Claude Code WebFetch rules use WebFetch(domain:example.com); WebFetch(domain:*.example.com) matches subdomains at any depth but not example.com itself.
- Claude Code MCP permission rules use mcp__<server>__* for all tools of a server and mcp__<server>__<tool> for one tool.
- Agent(AgentName) permission rules control which subagents Claude may use; putting Agent(Explore) in deny disables the Explore subagent.
- If a tool is denied at any Claude Code settings level, no other level can allow it, and managed settings cannot be overridden even by command-line flags.

## How to apply it here
- Give reviewer agents no Edit, Write or Bash in tools, and back critical bans with deny rules in project settings.
- Write path rules with Edit(...) rather than Write(...), since Write path rules never match.
- Use Agent(name) deny rules when a subagent must be switched off without deleting its file.
