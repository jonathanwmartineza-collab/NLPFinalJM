# Keep a Changelog 1.1.0: release notes people can read

- Source: Keep a Changelog 1.1.0 — https://keepachangelog.com/en/1.1.0/ (accessed 2026-11-30)
- Publisher: Keep a Changelog project (keepachangelog.com)
- Licence: MIT · Copy in repo: link only

Why this matters for delivery-lead: the release milestone ends with release notes; Keep a Changelog gives a simple, widely used convention for what goes in them and what to avoid.

## Key facts
- Keep a Changelog defines a changelog as a file with a curated, chronologically ordered list of notable changes for each version of a project.
- The Keep a Changelog guiding principles: write for humans not machines, give every version an entry, group changes of the same type, make versions and sections linkable, list the latest version first, show each release date, and state whether Semantic Versioning is followed.
- Keep a Changelog uses six types of changes: Added, Changed, Deprecated, Removed, Fixed and Security.
- Keep a Changelog recommends an Unreleased section at the top for upcoming changes, whose entries move into a new version section at release time.
- Keep a Changelog recommends ISO 8601 dates (YYYY-MM-DD), ordered from largest to smallest unit to avoid regional month and day confusion.
- A yanked release in Keep a Changelog is a version pulled for a serious bug or security issue; it stays in the changelog marked with a [YANKED] tag.
- Keep a Changelog says a raw commit log diff is not a changelog, because commits record code steps while changelog entries record differences that matter to end users.
- Keep a Changelog says a changelog that lists only some changes is nearly as risky as none, because users treat it as the single source of truth.
- Keep a Changelog says deprecations, removals and breaking changes must always be listed, so users can upgrade step by step.
- Keep a Changelog recommends the file name CHANGELOG.md, though some projects use HISTORY, NEWS or RELEASES.
- Keep a Changelog notes that GitHub Releases notes display only inside GitHub and are less discoverable than a standard uppercase file in the repository.
- Keep a Changelog says rewriting a changelog is fine, for example to add a missing release or a breaking change left out of its notes.

## How to apply it here
- Keep an Unreleased section updated as each milestone closes; the release milestone then only moves it under a dated version.
- Write entries as user-visible effects ("Fixed: the contact form now shows an error when offline"), not commit titles.
