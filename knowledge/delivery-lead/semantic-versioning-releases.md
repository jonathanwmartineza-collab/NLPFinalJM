# Semantic Versioning 2.0.0 for release numbers

- Source: Semantic Versioning 2.0.0 — https://semver.org/ (accessed 2026-11-30)
- Publisher: semver.org (Semantic Versioning specification)
- Licence: CC BY 3.0 · Copy in repo: link only

Why this matters for delivery-lead: a release checklist needs a version number that tells users how risky an update is; Semantic Versioning is the common rule for choosing MAJOR, MINOR or PATCH and for handling mistakes after a release.

## Key facts
- Semantic Versioning 2.0.0 uses the format MAJOR.MINOR.PATCH: MAJOR for incompatible API changes, MINOR for backward-compatible new functionality, PATCH for backward-compatible bug fixes.
- Semantic Versioning rule 1 says software using SemVer must declare a public API, in code or in documentation, and that API should be precise and comprehensive.
- Semantic Versioning numbers are non-negative integers without leading zeroes, and each element increases numerically, for example 1.9.0 then 1.10.0 then 1.11.0.
- Semantic Versioning rule 3 says the contents of a released version must not be modified; any change must ship as a new version.
- Semantic Versioning major version zero (0.y.z) is for initial development: anything may change at any time and the public API should not be considered stable.
- Semantic Versioning version 1.0.0 defines the public API; the SemVer FAQ says to release 1.0.0 once the software is used in production or users depend on a stable API.
- The Semantic Versioning FAQ suggests starting initial development at 0.1.0 and incrementing the minor version for each subsequent release.
- In Semantic Versioning, deprecating public API functionality is a MINOR bump, and the FAQ asks for at least one minor release containing the deprecation before removal in a major release.
- A Semantic Versioning pre-release is marked by a hyphen and dot-separated identifiers after the patch, for example 1.0.0-alpha, and ranks lower than the normal version 1.0.0.
- Semantic Versioning build metadata follows a plus sign, for example 1.0.0+20130313144700, and is ignored when comparing precedence.
- Semantic Versioning precedence example from the spec: 1.0.0-alpha < 1.0.0-alpha.1 < 1.0.0-alpha.beta < 1.0.0-beta < 1.0.0-beta.2 < 1.0.0-beta.11 < 1.0.0-rc.1 < 1.0.0.
- If a breaking change ships by accident in a SemVer minor release, the FAQ says fix it with a new minor release that restores compatibility, do not modify the existing release, and tell users.
- The Semantic Versioning FAQ says "v1.2.3" is not itself a semantic version; the "v" prefix is a common tag convention and the semantic version is 1.2.3.

## How to apply it here
- For a website with no public API, define the "public API" in the release notes (URLs, saved data formats, embed codes) so MAJOR has a real meaning.
- Stay on 0.y.z through the MVP milestones and plan 1.0.0 as the release milestone when real users depend on the app.
- Never re-deploy different content under an existing version tag; cut a new PATCH instead and say so in status.
