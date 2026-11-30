# Semantic Versioning 2.0.0: what version numbers promise

- Source: Semantic Versioning 2.0.0 — https://semver.org/spec/v2.0.0.html (accessed 2026-11-30)
- Publisher: Semantic Versioning (semver.org)
- Licence: CC-BY-3.0 · Copy in repo: link only

Why this matters for technical-writer: release notes and changelogs are organised by version number, and readers judge how risky an upgrade is from that number. SemVer gives the exact rules for when to bump major, minor or patch and how to label pre-releases.

## Key facts
- SemVer 2.0.0 uses the form MAJOR.MINOR.PATCH: bump MAJOR for incompatible API changes, MINOR for backward-compatible new functionality, and PATCH for backward-compatible bug fixes.
- SemVer requires software to declare a public API, either in code or in documentation, and says that API should be precise and comprehensive.
- A SemVer normal version is X.Y.Z with non-negative integers and no leading zeroes, and each part increases numerically, so 1.9.0 is followed by 1.10.0.
- SemVer forbids changing the contents of a released version; any modification must be released as a new version.
- SemVer major version zero (0.y.z) is for initial development: anything may change at any time and the public API should not be considered stable.
- In SemVer, version 1.0.0 defines the public API; the FAQ says software used in production, or with users depending on a stable API, should probably already be 1.0.0.
- SemVer requires a MINOR bump when any public API functionality is marked deprecated, and resets PATCH to 0 when MINOR increases.
- SemVer resets both MINOR and PATCH to 0 when MAJOR increases.
- A SemVer pre-release adds a hyphen and dot-separated identifiers after the patch, such as 1.0.0-alpha.1, and has lower precedence than the matching normal version.
- SemVer build metadata adds a plus sign and identifiers, such as 1.0.0+20130313144700, and is ignored when comparing version precedence.
- SemVer precedence example: 1.0.0-alpha < 1.0.0-alpha.1 < 1.0.0-alpha.beta < 1.0.0-beta < 1.0.0-beta.2 < 1.0.0-beta.11 < 1.0.0-rc.1 < 1.0.0.
- The SemVer FAQ says "v1.2.3" is not itself a semantic version; the "v" prefix is a common tag-name convention and the semantic version is 1.2.3.
- The SemVer FAQ says to deprecate by updating the docs and shipping a minor release with the deprecation, and to keep at least one such minor release before removal in a major release.
- The SemVer FAQ suggests starting initial development at 0.1.0 and bumping the minor version for each subsequent release.

## How to apply it here
- In release notes, state the version and what kind of bump it is, and lead a major release with its breaking changes and the upgrade steps.
- Say in the README or changelog that the project follows Semantic Versioning, if it does.
- If a breaking change slipped into a minor release, document the offending version and tell readers, rather than editing the old release.
