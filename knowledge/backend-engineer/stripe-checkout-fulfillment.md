# Granting access after a Stripe Checkout payment (fulfillment)

- Source: Fulfill orders | Stripe Documentation — https://docs.stripe.com/checkout/fulfillment (accessed 2026-11-30)
- Publisher: Stripe
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for backend-engineer: "connect Stripe so people who pay automatically get access" is exactly Stripe's fulfillment flow; this page says which events to listen for and why the success page alone is not enough.

## Key facts
- Stripe fulfillment means giving the customer what they paid for after a Checkout Sessions or Payment Links payment, such as granting access to a service or shipping goods.
- Stripe says fulfillment must be driven by webhooks, because a customer can pay and then lose their connection before the Checkout landing page loads.
- Stripe webhooks are required for fulfillment when selling subscriptions or accepting payment methods with delayed success notification.
- Stripe Payment Links use Checkout, so the Checkout fulfillment guidance applies to Payment Links too.
- A Stripe fulfill_checkout function must handle being called many times, even concurrently, with the same Checkout Session ID, and must record fulfillment status for that session.
- A Stripe fulfill_checkout function should retrieve the Checkout Session from the API with line_items expanded and check payment_status before fulfilling; the sample only fulfills when payment_status is not "unpaid".
- Stripe creates a checkout.session.completed event when someone pays through Checkout; the webhook handler should call the fulfillment function for that event.
- Stripe delayed payment methods such as ACH direct debit send checkout.session.async_payment_succeeded when the payment later succeeds, and checkout.session.async_payment_failed when it fails.
- Stripe success_url can include the {CHECKOUT_SESSION_ID} placeholder, which Stripe replaces with the real Checkout Session ID when redirecting the customer.
- When a webhook endpoint listens for checkout.session.completed and a success_url is set, Stripe Checkout waits up to 10 seconds for the webhook response before redirecting the customer.
- Stripe recommends also running fulfillment from the landing page using the session ID in the URL, because webhooks can be delayed; the webhook remains the guarantee.
- Stripe test card 4242 4242 4242 4242, with any future expiry and any 3-digit CVC, completes a test Checkout payment in a sandbox.
- For a Checkout Session with many line items, Stripe recommends auto-pagination with the Checkout line items API to retrieve all of them.

## How to apply it here
- Build one idempotent grantAccess(sessionId) function on the server and call it from both the verified webhook and the success page request.
- Store "fulfilled" per Checkout Session ID so the second caller does nothing.
- Never trust a client-side flag or URL parameter alone; always re-fetch the session from Stripe on the server before granting access.
