# Semantic Versioning 2.0.0 for a token and component library

- Source: Semantic Versioning 2.0.0 — https://semver.org/ (accessed 2026-11-30)
- Publisher: Semantic Versioning (semver.org)
- Licence: CC-BY-3.0 (as stated on the page) · Copy in repo: link only

Why this matters for design-systems-lead: the design system promises "no silent breaking changes". SemVer gives precise rules for when a token rename, a removed variant or a new component is a major, minor or patch release, and how deprecation should be staged.

## Key facts
- Semantic Versioning uses MAJOR.MINOR.PATCH: increment MAJOR for incompatible API changes, MINOR for backward-compatible new functionality, and PATCH for backward-compatible bug fixes.
- Semantic Versioning rule 1: software using SemVer must declare a public API, either in code or in documentation, and it should be precise and comprehensive.
- In Semantic Versioning, X, Y and Z are non-negative integers with no leading zeroes, and each increases numerically, so 1.9.0 is followed by 1.10.0.
- Semantic Versioning forbids changing a released version: once a version is released, any modification must ship as a new version.
- In Semantic Versioning, major version zero (0.y.z) is for initial development, anything may change, and the public API should not be treated as stable; 1.0.0 defines the public API.
- Semantic Versioning requires a MINOR increment when any public API functionality is marked as deprecated, and the patch number resets to 0 on a minor bump.
- Semantic Versioning requires a MAJOR increment for any backward-incompatible public API change, and minor and patch reset to 0.
- Semantic Versioning deprecation advice: update the documentation, ship a minor release with the deprecation, and keep at least one minor release containing the deprecation before removing it in a major release.
- Semantic Versioning pre-release versions add a hyphen and dot-separated identifiers (1.0.0-alpha.1) and rank lower than the normal version, so 1.0.0-alpha comes before 1.0.0.
- Semantic Versioning build metadata follows a plus sign (1.0.0+20130313144700) and is ignored when comparing version precedence.
- Semantic Versioning FAQ: "v1.2.3" is not itself a semantic version; the v prefix is a tag-name convention and the semantic version is 1.2.3.
- Semantic Versioning FAQ: if a breaking change ships by mistake as a minor release, release a new minor version that restores compatibility, and never modify the released version.
- Semantic Versioning FAQ: if software is used in production or users depend on a stable API, it should probably already be at 1.0.0.

## How to apply it here
- Treat token names, component props and documented CSS custom properties as the public API: renaming or removing any of them is a major release.
- Mark a token with $deprecated and a migration note in a minor release, keep it for at least one more minor release, then remove it in the next major.
- Value-only fixes that keep names and intent (for example correcting a contrast ratio) are patch releases; record each in the changelog.
