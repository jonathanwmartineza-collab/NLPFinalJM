# Keep a Changelog 1.1.0: release notes people can read

- Source: Keep a Changelog — https://keepachangelog.com/en/1.1.0/ (accessed 2026-11-30)
- Publisher: Keep a Changelog project
- Licence: unconfirmed · Copy in repo: link only

Why this matters for technical-writer: visitors ask the agent to turn a list of changes into release notes customers understand. Keep a Changelog is the widely used convention for a human-readable CHANGELOG, with fixed change types, dates and an Unreleased section.

## Key facts
- Keep a Changelog defines a changelog as a curated, chronologically ordered list of notable changes for each version of a project.
- The Keep a Changelog guiding principles: changelogs are for humans not machines, every version gets an entry, the same types of change are grouped, versions and sections are linkable, and the latest version comes first.
- Keep a Changelog also says each version shows its release date and the changelog should state whether the project follows Semantic Versioning.
- Keep a Changelog uses six change types: Added (new features), Changed (existing functionality), Deprecated (soon to be removed), Removed (now removed), Fixed (bug fixes) and Security (vulnerabilities).
- Keep a Changelog recommends an Unreleased section at the top, so readers see what is coming and the items can move into a new version section at release time.
- Keep a Changelog calls commit-log diffs a bad changelog because merge commits, obscure titles and documentation commits add noise; a changelog entry describes the notable difference, often across many commits.
- Keep a Changelog says that, at minimum, a changelog must list deprecations, removals and any breaking changes, so upgrades never break silently.
- Keep a Changelog recommends dates in the ISO 8601 form YYYY-MM-DD, because they run from largest to smallest unit and cannot be confused with regional formats.
- Keep a Changelog warns that a changelog listing only some important changes can be as dangerous as none, because readers treat it as the single source of truth.
- Keep a Changelog recommends naming the file CHANGELOG.md; some projects use HISTORY, NEWS or RELEASES instead.
- Keep a Changelog notes that GitHub Releases produce a non-portable changelog that only displays inside GitHub and is less discoverable than an uppercase file.
- Keep a Changelog says yanked releases (pulled for a serious bug or security issue) should still appear, marked with a loud [YANKED] tag after the date.
- Keep a Changelog says rewriting a changelog is fine to add missing releases or a forgotten breaking change.

## How to apply it here
- Turn a raw change list into the six groups, newest version first, each heading with a version number and a YYYY-MM-DD date.
- Write each entry in plain words about what the reader can now do or what broke for them, not about internal commits.
- Put breaking changes and removals first or flag them clearly, with what the reader must do to upgrade.
