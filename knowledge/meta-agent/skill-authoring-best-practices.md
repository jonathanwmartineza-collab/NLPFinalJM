# Skill authoring best practices (Anthropic platform docs)

- Source: Skill authoring best practices — https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices (accessed 2026-11-30)
- Publisher: Anthropic
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for meta-agent: turning a checklist or process into a skill is a core meta-agent job, and this page gives Anthropic's rules for names, descriptions, structure and testing.

## Key facts
- Agent Skills load in stages: only the name and description sit in context at startup, SKILL.md loads when the skill is relevant, and other files load only when needed.
- A Skill name must be at most 64 characters, use only lowercase letters, numbers and hyphens, contain no XML tags and not contain the reserved words "anthropic" or "claude".
- A Skill description is required, non-empty, at most 1,024 characters, free of XML tags, and should state both what the skill does and when to use it.
- Skill descriptions should be written in the third person because they are injected into the system prompt; first-person and second-person descriptions are discouraged.
- Anthropic recommends gerund names for Skills, such as processing-pdfs, and warns against vague names like helper, utils or tools.
- The SKILL.md body should stay under 500 lines, with extra material split into separate files linked directly from SKILL.md.
- Skill reference files should be one level deep from SKILL.md, because Claude may only partly read files that are reached through other files.
- Skill reference files longer than 100 lines should start with a table of contents so Claude sees their full scope when previewing.
- Skill instructions should match freedom to fragility: free text for tasks with many valid approaches, exact scripts with no flags for fragile, must-be-consistent operations.
- Complex Skill workflows should give Claude a copyable checklist and a validate, fix, repeat loop that only proceeds once validation passes.
- Skills should avoid time-sensitive wording; deprecated material belongs in a collapsed "old patterns" section.
- Anthropic says to build Skill evaluations first: note failures without the skill, write at least three evaluation scenarios, measure a baseline, then write minimal instructions.
- Skills should be tested with every model they will run on, because Haiku may need more guidance than Sonnet or Opus.
- Skill scripts should handle errors themselves ("solve, don't punt"), justify every constant, and use forward slashes in all paths.
- Skills should name MCP tools in the fully qualified form ServerName:tool_name.

## How to apply it here
- Before adding a skill, write three evaluation prompts from real failures and record the baseline answer.
- Check every new skill against the length rules (name 64, description 1,024, body under 500 lines) before committing.
- Keep the description concrete, with the trigger words a visitor or agent would actually use.
