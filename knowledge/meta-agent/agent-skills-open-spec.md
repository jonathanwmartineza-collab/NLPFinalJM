# Agent Skills open specification: SKILL.md format

- Source: Specification (Agent Skills) — https://agentskills.io/specification.md (accessed 2026-11-30)
- Publisher: Agent Skills project (agentskills.io)
- Licence: unconfirmed · Copy in repo: link only

Why this matters for meta-agent: the open Agent Skills format defines the portable core of SKILL.md, so skills that follow it can move between agents and tools beyond Claude Code.

## Key facts
- In the Agent Skills specification, a skill is a directory that contains at least a SKILL.md file, with optional scripts/, references/ and assets/ folders.
- An Agent Skills SKILL.md must contain YAML frontmatter followed by Markdown content.
- The Agent Skills name field is required, 1 to 64 characters, lowercase a-z, digits and hyphens only, must not start or end with a hyphen, and must not contain consecutive hyphens.
- The Agent Skills name field must match the name of the skill's parent directory.
- The Agent Skills description field is required, 1 to 1,024 characters, and should say what the skill does, when to use it, and include keywords that help agents pick it.
- The Agent Skills spec gives "Helps with PDFs." as an example of a poor description because it names no task or trigger.
- The optional Agent Skills license field holds a licence name or the name of a bundled licence file.
- The optional Agent Skills compatibility field is 1 to 500 characters and should appear only when the skill has environment requirements such as packages or network access.
- The optional Agent Skills metadata field is a map from string keys to string values for client-specific properties.
- The Agent Skills allowed-tools field is an experimental space-separated list of pre-approved tools, and support varies between agent implementations.
- Agent Skills load progressively: about 100 tokens of name and description at startup, the SKILL.md body (under 5,000 tokens recommended) on activation, and resources only when needed.
- The Agent Skills spec recommends keeping SKILL.md under 500 lines and file references one level deep, using relative paths from the skill root.
- The skills-ref reference library validates a skill with the command skills-ref validate followed by the skill folder path.

## How to apply it here
- Keep each skill folder name identical to its name field, in lowercase with single hyphens.
- Use only name, description, license, compatibility, metadata and allowed-tools when a skill must also work outside Claude Code.
- Add a check that every SKILL.md description is under 1,024 characters and names both the task and the trigger.
