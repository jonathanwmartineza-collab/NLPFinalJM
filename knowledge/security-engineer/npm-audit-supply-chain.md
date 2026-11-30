# npm audit: checking dependencies and package signatures

- Source: npm-audit | npm Docs (CLI v10) — https://docs.npmjs.com/cli/v10/commands/npm-audit/ (accessed 2026-11-30)
- Publisher: npm, Inc. (GitHub) — npm CLI documentation
- Licence: unconfirmed · Copy in repo: link only

Why this matters for security-engineer: OWASP Top 10:2025 A03 is Software Supply Chain Failures. npm audit is the built-in first check for a Vite/React project's dependencies, and its options decide whether a CI gate actually fails.

## Key facts
- The npm audit command sends a description of the project's dependencies to the configured registry and returns a report of known vulnerabilities with suggested remediation.
- The npm audit command exits with code 0 when no vulnerabilities are found and with a non-zero code by default when any vulnerability is found, which lets it fail a CI step.
- The npm audit --audit-level option sets the minimum severity that causes a non-zero exit; accepted values are info, low, moderate, high, critical and none, and the option does not filter the printed report.
- The npm audit fix command applies compatible remediations by running a full npm install, and some vulnerabilities still need manual review.
- The npm audit fix --force option allows installs outside the declared version range, including semver-major updates, and npm advises against it without a clear plan.
- The npm audit fix --dry-run option reports what would change without changing anything; combined with --json it gives a machine-readable preview.
- By default npm audit requires a package-lock.json or shrinkwrap file; --no-package-lock bypasses this but results may differ between runs.
- The npm audit omit option defaults to dev when NODE_ENV is production, and accepts dev, optional or peer to leave those dependency types out of the audit.
- A meta-vulnerability in npm audit is a package that is vulnerable only because it depends on a vulnerable range of another package.
- Since npm 7 the default npm audit endpoint is the Bulk Advisory endpoint, which posts each package's name and versions; the slower Quick Audit endpoint is the fallback and also sends npm version, Node version, platform and architecture.
- The npm audit signatures subcommand verifies registry signatures and provenance attestations of downloaded packages against public keys published by the registry.
- npm audit signatures currently supports only the ecdsa-sha2-nistp256 key type.

## How to apply it here
- Run npm audit --audit-level=high in the release gate, and record the command output as evidence rather than writing "dependencies are fine".
- Run npm audit signatures after npm ci to confirm packages were not tampered with between the registry and the build.
- Review --force upgrades by hand, since a semver-major bump in the in-browser model package can break model loading.
