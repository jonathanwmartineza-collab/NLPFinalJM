# Receiving Stripe webhooks safely (signatures, retries, duplicates)

- Source: Receive Stripe events in your webhook endpoint — https://docs.stripe.com/webhooks (accessed 2026-11-30)
- Publisher: Stripe
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for backend-engineer: "people who pay automatically get access" is built on a webhook endpoint; Stripe's rules on signature checks, fast replies, retries and duplicates decide whether access is granted correctly and safely.

## Key facts
- Stripe webhook endpoints must be publicly accessible HTTPS URLs in live mode, and an account can register up to 16 event destinations.
- Stripe signs every webhook event with a Stripe-Signature header; the endpoint verifies it using the raw request body and the endpoint's signing secret, which begins with whsec_.
- Stripe signature verification needs the raw, unmodified request body; any framework parsing or re-serialising the body makes verification fail.
- Stripe webhook handlers must return a 2xx status quickly, before slow logic such as updating an invoice in an accounting system, otherwise the delivery can time out.
- Stripe treats a 3xx redirect response to a webhook delivery as a failure, so the registered URL must be the final URL.
- Stripe retries failed live-mode webhook deliveries for up to three days with exponential back-off; sandbox deliveries are retried three times over a few hours.
- Stripe does not guarantee event order (for example invoice.paid may arrive before customer.subscription.created), so handlers must not depend on order.
- Stripe webhook endpoints can receive the same event more than once; log processed event IDs and skip events already handled, and do not use the created timestamp for ordering or deduplication.
- Stripe replay protection: the Stripe-Signature header contains a signed timestamp, and the official libraries reject events older than a default tolerance of 5 minutes.
- Stripe warns never to set the signature tolerance to 0, because a value of 0 disables the recency check entirely.
- Stripe recommends listening only to the event types an integration needs, and processing events through an asynchronous queue to survive spikes such as month-start renewals.
- Stripe signing secrets can be rolled in the Dashboard, with the old secret kept valid for up to 7 days while the server is updated; test and live modes use different secrets.
- Stripe webhooks need TLS 1.2 or 1.3, and framework CSRF protection may need to exempt the webhook route.
- Stripe CLI command stripe listen forwards events to a local endpoint for testing, and stripe trigger payment_intent.succeeded sends a test event.

## How to apply it here
- In a Netlify Function read the body with req.text(), verify the signature with the Stripe library and the STRIPE_WEBHOOK_SECRET environment variable, then return 200 fast.
- Store processed event IDs (for example in a key-value store) so a retried event never grants access twice.
- Never grant paid access from a browser redirect alone; grant it from a verified webhook event.
