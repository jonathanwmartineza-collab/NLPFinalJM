# Knowledge index: backend-engineer

Read this index first, then the notes that fit the task. Name the notes you used in your answer.

## Quick reference
- Validate every input with a schema; cap body size.
- Consistent error shape; never leak internals.
- Rate limits sized to real fan-out; secrets only server-side.

## Notes
- [One error shape for HTTP APIs (RFC 9457 Problem Details)](problem-details-error-shape.md): when designing error responses or validation failures for an endpoint
- [OWASP API Security Top 10 (2023 edition)](owasp-api-top-10-2023.md): when reviewing any endpoint, webhook or password gate
- [Netlify Functions: what they are and when to use them](netlify-functions-overview.md): before proposing server code on Netlify (this repo has none)
- [HTTP 429 Too Many Requests and other RFC 6585 status codes](http-429-and-extra-status-codes.md): Choosing 429, 428, 431 or 511 responses and the Retry-After header.
- [Netlify rate limiting rules (code-based and UI-based)](netlify-rate-limiting-rules.md): Rate limiting a Netlify site or function to stop abuse and spam bursts.
- [Storing passwords safely (OWASP Password Storage Cheat Sheet)](password-storage-hashing.md): Storing passwords or a password gate: Argon2id, scrypt, bcrypt, PBKDF2 settings.
- [Receiving Stripe webhooks safely (signatures, retries, duplicates)](stripe-webhooks-verification.md): Receiving Stripe webhooks safely: signature checks, retries, quick 2xx replies.
- [Granting access after a Stripe Checkout payment (fulfillment)](stripe-checkout-fulfillment.md): Granting access after Stripe Checkout payment without double fulfilment.
- [Stripe API conventions: idempotency keys, errors and API keys](stripe-api-idempotency-and-errors.md): Retrying Stripe API calls safely with idempotency keys.
- [Session cookies: Set-Cookie attributes and cookie prefixes](set-cookie-session-attributes.md): Setting session cookies: Secure, HttpOnly, SameSite, prefixes, expiry.
- [Spam-proofing a Netlify contact form (Akismet, honeypot, reCAPTCHA 2)](netlify-forms-spam-filters.md): Stopping contact-form spam on Netlify Forms with honeypots and reCAPTCHA.
- [CORS: simple requests, preflight and credentials](cors-preflight-and-credentials.md): Cross-origin API calls: CORS preflight, allowed origins and credentials.
- [HTTP request methods: safe, idempotent and cacheable](http-methods-safe-idempotent.md): Picking HTTP methods: which are safe, idempotent or cacheable.
- [Netlify platform for our apps](../_shared/netlify-platform.md)
- [Web and LLM application security](../_shared/llm-and-web-security.md)
- [Claude API (5.5 models) for web features](../_shared/claude-api-5-5.md)
- [This website: how to use the experts and where their answers come from](../_shared/this-site-how-answers-work.md): grounded answers, sources, getting started, troubleshooting.
- [This website: privacy note](../_shared/this-site-privacy.md): what stays on the device, what the site stores, the model download.
- [This website: the NLP Lab](../_shared/this-site-nlp-lab.md): what NLTK and spaCy do here and where each runs.
- [This website: the on-device AI models](../_shared/this-site-models.md): Quality and Lite tiers, sizes, licences.

Maintained by the knowledge-curator (source-notes skill). Last reviewed 2026-11-30.
