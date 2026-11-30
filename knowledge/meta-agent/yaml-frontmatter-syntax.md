# YAML 1.2.2 rules that keep frontmatter parsing

- Source: YAML Ain't Markup Language (YAML) version 1.2 (revision 1.2.2) — https://yaml.org/spec/1.2.2/ (accessed 2026-11-30)
- Publisher: YAML Language Development Team (yaml.org)
- Licence: may be freely copied if not modified (as stated in the specification) · Copy in repo: link only

Why this matters for meta-agent: agent and skill files start with YAML frontmatter, and a file whose YAML does not parse is skipped, so the syntax rules decide whether an agent shows up at all.

## Key facts
- YAML 1.2.2 is dated 2021-10-01 and is a revision of YAML 1.2 with no normative changes, meant to correct errors and add clarity.
- YAML indentation is made of spaces only; tab characters must not be used for indentation.
- In YAML, sibling nodes in a block collection must use exactly the same indentation level.
- In YAML, the marker --- separates directives from document content and starts a document; the marker ... ends a document without starting a new one.
- YAML comments start with # and must be separated from other tokens by whitespace; comments cannot appear inside scalars.
- YAML indicator characters such as -, ?, :, comma, [, ], {, }, #, &, *, !, |, >, quotes and % carry special meaning, and @ and backtick are reserved and cannot start a plain scalar.
- In a single-quoted YAML scalar, a single quote is written as two single quotes ('') and backslash escapes are not interpreted.
- Escape sequences such as \n, \t, \x, \u and \U are interpreted only inside double-quoted YAML scalars.
- A YAML literal block scalar (|) keeps line breaks, while a folded block scalar (>) turns line breaks into spaces.
- YAML block sequences use "- " entries and block mappings use "key: value" pairs; flow sequences use [ ] and flow mappings use { }.
- Keys within one YAML mapping must be unique.
- YAML 1.2 aimed to make YAML a strict superset of JSON.
- A YAML anchor (&name) marks a node and an alias (*name) refers back to it; anchor names are discarded once the document is composed.

## How to apply it here
- Quote every frontmatter string in double quotes, as the house format requires, so colons, # signs and leading indicator characters in descriptions cannot break parsing.
- Indent frontmatter lists with spaces only and check for duplicate keys in the validator.
- Make the validator parse each agent's YAML and fail loudly, because the runtime skips a broken file silently.
