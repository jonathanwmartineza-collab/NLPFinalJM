# Claude Code plugins: plugin.json manifest and layout

- Source: Plugin manifest reference — https://code.claude.com/docs/en/plugins-reference (accessed 2026-11-30)
- Publisher: Anthropic
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for meta-agent: packaging the studio's agents and skills as a plugin is the standard way to share them, and the manifest rules decide whether such a plugin loads.

## Key facts
- A Claude Code plugin manifest is the file .claude-plugin/plugin.json; it is optional, and without it Claude Code loads components found in the standard layout.
- In a Claude Code plugin, only plugin.json goes inside .claude-plugin/; skills/, commands/, agents/ and hooks/ sit at the plugin root.
- In plugin.json, name is the only required field; it must be kebab-case with no spaces, @, colon or path separators.
- Every component of a Claude Code plugin is namespaced under the plugin name, so an agent reviewer in plugin deploy-tools appears as deploy-tools:reviewer.
- claude plugin validate is the authoritative manifest check; it reports "Validation passed", "Validation passed with warnings" or "Validation failed", and --strict turns warnings into failures for CI.
- An unrecognised top-level key in plugin.json is stripped with a warning, while an unknown key inside userConfig, channels, lspServers or monitors entries is an error that stops the plugin loading.
- Plugin names starting with claude-, anthropic-, anthropics- or cc-plugin- are rejected as reserved by claude plugin validate.
- Every component path in plugin.json must start with ./, stay inside the plugin root and exist; a path containing .. is reported as a possible path traversal.
- Setting commands, agents or outputStyles in plugin.json replaces the default folder scan, setting skills adds to the default skills/ scan, and hooks, mcpServers and lspServers merge with their default files.
- The agents key in plugin.json accepts only .md files, not directories, while skills entries must be directories.
- ${CLAUDE_PLUGIN_ROOT} is the plugin's installed directory and changes on update, so state belongs in ${CLAUDE_PLUGIN_DATA}, which survives updates.
- A plugin's version field pins users to that version until it changes; it is not checked against semver.
- A CLAUDE.md at a plugin's root is not loaded as context and draws a validator warning; instructions belong in a skill.
- userConfig values marked sensitive: true are masked and stored in the platform's secure credential store instead of settings.json.

## How to apply it here
- If the roster is ever shipped as a plugin, keep agents and skills at the plugin root, add a kebab-case name and run claude plugin validate --strict in CI.
- Remember plugin agents are namespaced and ignore some frontmatter fields, so test them after packaging.
- Never put secrets in plugin.json; use sensitive userConfig fields.
