# Knowledge index: security-engineer

Read this index first, then the notes that fit the task. Name the notes you used in your answer.

## Quick reference
- Grep the client bundle for secrets and env names.
- Every endpoint: auth, validation, rate limit.
- Test sandbox isolation for generated code.

## Notes
- [OWASP Top 10:2025, and what changed since 2021](owasp-top-10-2025.md): labelling findings with the 2025 categories and mapping them to this site
- [Content-Security-Policy: directives, fallbacks and values](csp-header-reference.md): reading or changing a Content-Security-Policy directive or value
- [OWASP CSP Cheat Sheet: how to deploy a policy that holds](owasp-csp-cheat-sheet.md): deciding how to deliver and tighten the site's CSP
- [OWASP LLM Prompt Injection Prevention: attacks and layered defences](owasp-llm-prompt-injection-prevention.md): When asked how to stop chatbot jailbreaks or prompt injection.
- [Vite environment variables: what reaches the browser bundle](vite-env-variables-secrets.md): When asked if an API key can live in a Vite/React front end.
- [OWASP HTTP security response headers: recommended values](owasp-http-headers-cheat-sheet.md): When setting or reviewing HSTS, nosniff, COOP/COEP and other headers.
- [OWASP Authentication: login, lockout and error-message rules](owasp-authentication-cheat-sheet.md): When reviewing a login, lockout, error messages or password rules.
- [NIST SP 800-63B: password, throttling and session rules](nist-sp-800-63b-passwords.md): When judging password length, rotation, blocklist or lockout policy.
- [Sandboxing generated code with the iframe sandbox attribute](mdn-iframe-sandbox.md): When sandboxing AI-generated code or untrusted HTML previews.
- [OWASP Secrets Management: storing, rotating and responding to leaked keys](owasp-secrets-management.md): When a key leaks or when storing and rotating secrets in CI/CD.
- [OWASP Session Management: session IDs, cookies and timeouts](owasp-session-management.md): When checking cookies, session IDs, timeouts, logout or token storage.
- [OWASP XSS Prevention: encoding, safe sinks and framework escape hatches](owasp-xss-prevention.md): When rendering user or model text safely in React or the DOM.
- [npm audit: checking dependencies and package signatures](npm-audit-supply-chain.md): When checking dependencies for vulnerabilities or signatures.
- [Web and LLM application security](../_shared/llm-and-web-security.md)
- [Netlify platform for our apps](../_shared/netlify-platform.md)
- [Claude API (5.5 models) for web features](../_shared/claude-api-5-5.md)
- [This website: how to use the experts and where their answers come from](../_shared/this-site-how-answers-work.md): grounded answers, sources, getting started, troubleshooting.
- [This website: privacy note](../_shared/this-site-privacy.md): what stays on the device, what the site stores, the model download.
- [This website: the NLP Lab](../_shared/this-site-nlp-lab.md): what NLTK and spaCy do here and where each runs.
- [This website: the on-device AI models](../_shared/this-site-models.md): Quality and Lite tiers, sizes, licences.

Maintained by the knowledge-curator (source-notes skill). Last reviewed 2026-11-30.
