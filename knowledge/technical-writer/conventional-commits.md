# Conventional Commits 1.0.0: commit messages that feed release notes

- Source: Conventional Commits 1.0.0 — https://www.conventionalcommits.org/en/v1.0.0/ (accessed 2026-11-30)
- Publisher: Conventional Commits project
- Licence: unconfirmed · Copy in repo: link only

Why this matters for technical-writer: release notes are easier to write, or generate, when commit messages say what kind of change they are. Conventional Commits is the common convention that links commit types to changelog sections and Semantic Versioning bumps.

## Key facts
- Conventional Commits 1.0.0 structures a commit message as a type, an optional scope in parentheses, a colon and space, a short description, then an optional body and optional footers.
- In Conventional Commits, the type `feat` marks a new feature and correlates with a MINOR release in Semantic Versioning.
- In Conventional Commits, the type `fix` marks a bug fix and correlates with a PATCH release in Semantic Versioning.
- In Conventional Commits, a breaking change is marked by a `BREAKING CHANGE:` footer or a `!` just before the colon (for example `feat!:` or `feat(api)!:`), and correlates with a MAJOR release.
- A Conventional Commits breaking change can appear on a commit of any type, not only `feat` or `fix`.
- Conventional Commits allows types other than feat and fix; the commitlint conventional config recommends build, chore, ci, docs, style, refactor, perf and test.
- Conventional Commits extra types such as docs or chore have no effect on the Semantic Versioning bump unless they include a breaking change.
- A Conventional Commits scope is a noun naming a section of the codebase, written in parentheses, for example `feat(parser):`.
- In Conventional Commits, the body starts one blank line after the description, and footers start one blank line after the body.
- A Conventional Commits footer token uses hyphens instead of spaces (such as `Reviewed-by`), except `BREAKING CHANGE`, which may contain a space; `BREAKING-CHANGE` is a synonym.
- Conventional Commits units are not case-sensitive for tools, except BREAKING CHANGE, which must be uppercase.
- Conventional Commits lists its benefits as automatic CHANGELOG generation, automatic version-bump decisions, clearer communication of changes, triggering builds and an easier-to-explore history.
- The Conventional Commits FAQ advises splitting a commit that fits more than one type into several commits where possible.
- For reverts, the Conventional Commits FAQ suggests a `revert` type with a `Refs:` footer listing the reverted commit hashes.

## How to apply it here
- Map commit types to changelog groups when drafting notes: feat to Added, fix to Fixed, breaking changes flagged at the top.
- Rewrite commit descriptions into plain reader-facing language; a commit subject is not yet a release-note sentence.
- Leave docs, chore, ci and test commits out of customer-facing notes unless they change what users see.
