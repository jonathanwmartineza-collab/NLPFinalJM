# Knowledge index: meta-agent

Read this index first, then the notes that fit the task. Name the notes you used in your answer.

## Quick reference
- Run npm run validate:team and check:skills after every change.
- New expert: agent → skills → knowledge → routing table → CLAUDE.md → build.
- Skills with disable-model-invocation can't be preloaded.
- NLP final: keep the five NLP agents and their skills (nltk-pipeline, spacy-pipeline, pyodide-nltk, netlify-python-build, nlp-eval) valid and routed.

## Notes
- [Subagent files: fields, loading and limits](subagent-file-format.md): when creating or fixing an agent file, or an agent does not show up
- [Skill files: fields, invocation and loading](skill-file-format.md): when creating or fixing a skill, or a skill does not trigger or preload
- [Claude Code hooks: events, matchers, exit codes and agent hooks](claude-code-hooks.md): Adding hooks to agents or skills; hook events, exit codes, matchers.
- [Claude Code permissions: modes and allow, ask and deny rules](claude-code-permissions.md): Permission modes and allow/ask/deny rules for agent tools.
- [CLAUDE.md, rules and auto memory in Claude Code](claude-md-memory-rules.md): How CLAUDE.md, imports, rules and auto memory load and their size limits.
- [Skill authoring best practices (Anthropic platform docs)](skill-authoring-best-practices.md): Writing a new skill: name, description, structure, evals.
- [Building effective agents: workflows, agents and when to use each](building-effective-agents.md): Choosing between a workflow, a single agent or orchestrator-workers.
- [Claude Code plugins: plugin.json manifest and layout](plugin-manifest-reference.md): Packaging agents and skills as a plugin with plugin.json.
- [Agent Skills open specification: SKILL.md format](agent-skills-open-spec.md): Portable SKILL.md fields and limits from the open Agent Skills spec.
- [Writing effective tools for agents](writing-tools-for-agents.md): Designing and evaluating tools and tool descriptions for agents.
- [Claude Code and MCP servers: transports, scopes and limits](claude-code-mcp-servers.md): Giving agents MCP servers: transports, scopes, naming, output limits.
- [YAML 1.2.2 rules that keep frontmatter parsing](yaml-frontmatter-syntax.md): Frontmatter YAML errors: quoting, indentation, comments, duplicate keys.
- [Claude Code agents and skills](../_shared/claude-code-agents-skills.md)
- [Testing and evidence](../_shared/testing-and-evidence.md)
- [NLP final architecture](../_shared/nlp-final-architecture.md)
- [This website: how to use the experts and where their answers come from](../_shared/this-site-how-answers-work.md): grounded answers, sources, getting started, troubleshooting.
- [This website: privacy note](../_shared/this-site-privacy.md): what stays on the device, what the site stores, the model download.
- [This website: the NLP Lab](../_shared/this-site-nlp-lab.md): what NLTK and spaCy do here and where each runs.
- [This website: the on-device AI models](../_shared/this-site-models.md): Quality and Lite tiers, sizes, licences.

Maintained by the knowledge-curator (source-notes skill). Last reviewed 2026-11-30.
