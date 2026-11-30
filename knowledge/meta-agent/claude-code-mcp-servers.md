# Claude Code and MCP servers: transports, scopes and limits

- Source: Connect Claude Code to tools via MCP — https://code.claude.com/docs/en/mcp (accessed 2026-11-30; read to about 100,000 of 114,383 characters)
- Publisher: Anthropic
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for meta-agent: agents that need outside tools get them through MCP servers, and the scope, naming and output rules decide how those tools reach an agent and its permission rules.

## Key facts
- Claude Code supports four MCP transports: HTTP (recommended for remote servers), SSE (deprecated), stdio for local processes, and WebSocket.
- MCP servers are added with claude mcp add; with --transport stdio, everything after -- is passed to the server unchanged.
- Claude Code MCP servers have three scopes: local (default, this project, stored in ~/.claude.json), project (shared through .mcp.json at the project root) and user (all projects, in ~/.claude.json).
- When one MCP server name is defined in several places, Claude Code uses local first, then project, then user, then plugin-provided servers, then claude.ai connectors; entries are not merged.
- Project-scoped MCP servers in .mcp.json need the user's approval in interactive sessions, but non-interactive runs such as claude -p load them without a prompt.
- .mcp.json supports environment expansion with ${VAR} and ${VAR:-default} in command, args, env, url and headers.
- In remote url and headers of .mcp.json, credential variables such as ANTHROPIC_API_KEY read as empty so a project config cannot leak the user's credentials.
- Claude Code warns when an MCP tool's output exceeds 10,000 tokens and caps output at 25,000 tokens by default, adjustable with MAX_MCP_OUTPUT_TOKENS.
- The MCP_TIMEOUT environment variable sets the MCP server startup timeout in milliseconds, for example 10000 for 10 seconds.
- Tool search is on by default in Claude Code, so MCP tools are discovered on demand instead of all being loaded up front.
- Tools from plugin-bundled MCP servers are named mcp__plugin_<plugin-name>_<server-name>__<tool-name>, and that full name is what permission rules and hook matchers must use.
- The Claude Code docs warn to verify trust in each MCP server, because servers that fetch outside content can expose the session to prompt injection.

## How to apply it here
- Give an agent an MCP server only when its craft needs it, and grant tools with exact mcp__server__tool names.
- Prefer project scope (.mcp.json) for servers the whole team needs, and never commit tokens; use ${VAR} expansion instead.
- Send any new third-party MCP server to security review before adding it to an agent.
