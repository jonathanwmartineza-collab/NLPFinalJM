# CLAUDE.md, rules and auto memory in Claude Code

- Source: How Claude remembers your project — https://code.claude.com/docs/en/memory (accessed 2026-11-30)
- Publisher: Anthropic
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for meta-agent: subagents read CLAUDE.md, so the project memory file is where roster-wide rules live, and its loading and size rules decide whether those rules are followed.

## Key facts
- Claude Code loads CLAUDE.md from four places: managed policy, user ~/.claude/CLAUDE.md, project ./CLAUDE.md or ./.claude/CLAUDE.md, and a private CLAUDE.local.md at the project root.
- CLAUDE.md files in the current directory and every ancestor directory load at launch and are concatenated, from the filesystem root down, so instructions nearer the working directory are read last.
- CLAUDE.md files in subdirectories load on demand, only when Claude reads or edits a file in that subdirectory.
- A CLAUDE.md can import another file with @path syntax; relative paths resolve from the importing file and imports nest up to four hops deep.
- Imports written inside code spans or fenced code blocks in CLAUDE.md are ignored, so wrapping a path in backticks mentions it without importing it.
- The Claude Code docs recommend keeping each CLAUDE.md under 200 lines, because longer files use more context and reduce adherence.
- CLAUDE.md instructions should be concrete and verifiable, grouped under Markdown headers and free of contradictions, since Claude may pick one of two conflicting rules arbitrarily.
- HTML block comments in CLAUDE.md are stripped before the file reaches Claude, while comments inside code blocks are kept.
- Files in .claude/rules/ without frontmatter load at launch; rules with a paths frontmatter field load only when Claude reads or edits matching files.
- Claude Code auto memory loads the first 200 lines or 25 KB of MEMORY.md, whichever comes first, at session start; topic files load on demand.
- Claude Code reads AGENTS.md directly only when no CLAUDE.md exists in the working directory or above; adding @AGENTS.md to a CLAUDE.md shares one file.
- CLAUDE.md files over 4 MiB are skipped entirely by Claude Code.
- The Claude Code docs say CLAUDE.md is context, not enforcement: for behaviour that must always happen use a hook, and for organisation-wide bans use managed permissions.deny.
- The /init command generates a starting CLAUDE.md from the codebase, and /memory lists and opens the loaded memory files.

## How to apply it here
- Keep roster-wide working agreements in the root CLAUDE.md, short and checkable, and move long references into imported or linked files.
- Put agent-specific rules in the agent file, not CLAUDE.md, so the shared file stays under 200 lines.
- When an agent "ignores" a rule, check for conflicting lines and consider a hook for must-run behaviour.
