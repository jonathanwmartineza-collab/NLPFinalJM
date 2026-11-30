# Stripe API conventions: idempotency keys, errors and API keys

- Source: Idempotent requests | Stripe API Reference — https://docs.stripe.com/api/idempotent_requests (accessed 2026-11-30)
- Publisher: Stripe
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for backend-engineer: payment calls must survive network retries without charging twice, and errors must be handled by type; the Stripe API reference is a well-known model of idempotency keys and error contracts that visitors ask about.

## Key facts
- Stripe idempotency keys let a client safely retry a create or update request after a connection error without performing the operation twice.
- Stripe idempotency keys are sent in the Idempotency-Key header, can be up to 255 characters, and Stripe suggests V4 UUIDs or another high-entropy random string.
- Stripe advises against using sensitive data such as email addresses or personal identifiers as idempotency keys.
- Stripe API v1 saves the status code and body of the first request with a given idempotency key once endpoint execution begins, and returns that saved response for retries, including 500 errors.
- Stripe API v1 can prune idempotency keys once they are at least 24 hours old; reusing a pruned key creates a new request.
- Stripe compares the parameters of a retry with the original request and returns an idempotency_error if the same Idempotency-Key is reused with a different endpoint or parameters.
- Stripe does not save an idempotent result if parameters fail validation or the request conflicts with a concurrent request, so those requests can be retried.
- Stripe API v1 accepts idempotency keys on all POST requests; sending them on GET or DELETE has no effect because those requests are idempotent by definition.
- Stripe HTTP status 409 Conflict means the request conflicts with another request, for example one using the same idempotency key.
- Stripe HTTP status 429 Too Many Requests means requests hit the API too quickly, and Stripe recommends exponential backoff.
- Stripe HTTP status 402 Request Failed means the parameters were valid but the request failed, and 424 means an external dependency failed.
- Stripe error type is one of api_error, card_error, idempotency_error or invalid_request_error; card_error is the most common and its message can be shown to users.
- Stripe test secret keys start with sk_test_, live secret keys with sk_live_, and restricted keys (for example rk_live_) limit damage if a key leaks; Stripe recommends restricted keys in live mode.
- Stripe says never to embed secret or restricted API keys in source code or client-side apps; use the platform's secrets vault or environment variables.
- Stripe API requests must use HTTPS; plain HTTP calls and unauthenticated calls fail.

## How to apply it here
- Generate one UUID per user action (for example per checkout click) and reuse it on every retry of that call.
- Mirror the same idea in your own POST endpoints: same key and same body returns the stored result; same key with a different body is rejected.
- Keep Stripe keys only in server environment variables and prefer a restricted key with the minimum permissions.
