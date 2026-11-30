# Pricing a subscription app: App Store rules and offer types

- Source: Auto-renewable Subscriptions - App Store - Apple Developer — https://developer.apple.com/app-store/subscriptions/ (accessed 2026-11-30)
- Publisher: Apple Inc. (Apple Developer)
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for product-strategist: subscription ideas (meal planners, habit trackers) need a pricing hypothesis. Apple's page gives concrete platform facts: revenue share, how tiers and groups work, what a sign-up screen must show, and which trial and discount types exist.

## Key facts
- Apple auto-renewable subscriptions renew automatically at the end of each duration until the user cancels, and Apple advises regular updates with new features or content to justify the recurring payment.
- For App Store auto-renewable subscriptions, the developer receives 70% of the price in a subscriber's first year, rising to 85% after one year of paid service, minus applicable taxes.
- App Store Small Business Program members receive 85% of the subscription price at each billing cycle regardless of the subscriber's tenure, minus applicable taxes.
- Free trials and renewal extensions do not count towards the one year of paid service used for Apple's 85% subscription revenue rate.
- Every App Store subscription belongs to a subscription group; people can buy only one subscription per group at a time, so one group is best practice for most apps.
- Within an App Store subscription group, levels rank tiers from most (level 1) to least; an upgrade applies immediately with a prorated refund, and a downgrade applies at the next renewal date.
- App Store subscriptions can use 800 price points across currencies, with 100 more higher price points available on request.
- An App Store subscription sign-up screen must show the subscription name and duration, what it provides, the full renewal price shown clearly, and a way to sign in or restore purchases.
- Apple requires the billed amount to be the most prominent price in a purchase flow; a per-month equivalent of an annual plan must be smaller and subordinate.
- For an App Store free trial, the purchase flow must state how long the trial lasts and the price billed when it ends.
- Apple names three discount types for subscription offers: free trial, pay as you go (discounted price per period) and pay up front (one-time price for a set duration).
- Apple's subscription offer types are introductory offers (new subscribers, one per subscription group), promotional offers (up to 10 per subscription), offer codes and win-back offers for former subscribers.
- Apple lists freemium apps and metered paywalls (for example 10 free articles a month) as ways to let people sample a subscription before paying.
- Apple warns that a lengthy sign-up process lowers subscription conversion, so ask only for necessary information.

## How to apply it here
- State a pricing hypothesis with the store's cut included: plan revenue at 70% in year one unless the small-business rate applies.
- Offer at most two or three tiers in one group, named so the difference is obvious, and show the full renewal price first.
- Pick one trial or freemium model as an assumption to test, and give growth-analyst the trial-to-paid conversion as the metric to track.
- Add the required sign-up screen elements as acceptance criteria on the subscribe story.
