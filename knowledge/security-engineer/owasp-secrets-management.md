# OWASP Secrets Management: storing, rotating and responding to leaked keys

- Source: Secrets Management - OWASP Cheat Sheet Series — https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html (accessed 2026-11-30)
- Publisher: OWASP Foundation (OWASP Cheat Sheet Series)
- Licence: CC BY-SA 4.0 · Copy in repo: link only

Why this matters for security-engineer: leaked API keys and tokens are the most common finding in small projects. This cheat sheet gives the order of steps after a leak and how keys should live in CI/CD and production.

## Key facts
- The OWASP Secrets Management Cheat Sheet's incident response order for an exposed secret is revoke it immediately, rotate it quickly, delete it from code and logs, then log who had access and when it was used.
- OWASP notes that deleting a leaked secret from code is not enough on its own, and that rewriting Git history to remove a secret has side effects; revocation comes first.
- OWASP recommends one centralised secrets solution, or a few standardised ones, and keeping production and development secrets in separate systems.
- OWASP says engineers should not have access to every secret; secrets need fine-grained, per-secret access control and least privilege.
- OWASP prefers dynamic secrets with short lease durations that are revoked when no longer needed, and notes that restarting an application does not revoke stolen credentials.
- OWASP advises automating rotation of static secrets; user passwords are excluded from scheduled rotation unless compromise is suspected, in line with NIST guidance.
- OWASP says secrets must never be transmitted in plaintext and recommends authenticated encryption such as AES-256-GCM or ChaCha20-Poly1305.
- OWASP says encryption keys should not be stored beside the data they protect unless the keys are themselves encrypted (envelope encryption).
- OWASP ranks environment variables as the least preferred way to inject secrets into containers, because they can appear in logs and dumps; secrets must never be hardcoded with Docker ENV or ARG.
- For CI/CD, OWASP recommends OIDC workload identity federation instead of static cloud keys, short TTLs, and preventing secret leakage to fork builds.
- OWASP recommends detecting secrets early (shift left) in the IDE and with pre-commit hooks, running more than one scanner, and names Yelp Detect Secrets and OWASP WrongSecrets.
- OWASP says audit logs for secrets should record requests, usage, expiry and admin actions, never log plaintext secrets, and be protected from tampering.
- OWASP names AWS Secrets Manager, Google Cloud Secret Manager and Azure Key Vault as dedicated secret stores, and HashiCorp Vault, CyberArk Conjur and Pulumi ESC for multi-cloud.

## How to apply it here
- If a key ever appears in a commit or a built bundle, treat it as compromised: revoke and rotate at the provider first, then clean the repository.
- Add a secret scan to the pre-push gate and scan the build output as well as source files.
- A static site that ships no secrets removes this whole class of incident; keep build-time variables free of credentials.
