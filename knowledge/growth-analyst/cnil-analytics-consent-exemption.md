# Analytics without a consent banner: the CNIL audience-measurement exemption

- Source: Sheet n°16: Use analytics on your websites and applications — https://www.cnil.fr/en/sheet-ndeg16-use-analytics-your-websites-and-applications (accessed 2026-11-30)
- Publisher: CNIL (Commission nationale de l'informatique et des libertés, the French data protection authority)
- Licence: unconfirmed · Copy in repo: link only

Why this matters for growth-analyst: visitors often ask whether a site needs a cookie banner just to count visits or run A/B tests. The CNIL GDPR developer guide sets out the exact conditions under which analytics cookies are exempt from consent in France.

## Key facts
- The CNIL developer guide says audience measurement tools reveal how visitors arrive at a site or app and reconstruct their journey, and because they use cookies they are normally subject to consent.
- Under the CNIL guidance, before setting or reading a cookie or tracker a site must inform users of its purpose, obtain their consent and give them a way to refuse.
- The consent duty applies to audience-measurement trackers unless they fall exactly within the CNIL exemption conditions.
- The CNIL consent exemption for analytics requires informing users that the trackers are used and giving them the ability to object.
- CNIL-exempt analytics trackers must be limited to two purposes only: audience measurement and A/B testing.
- CNIL-exempt analytics data must not be cross-checked with other processing, such as customer files or statistics on visits to other sites.
- A CNIL-exempt analytics tracker must be limited in scope to a single site or app publisher.
- CNIL-exempt analytics must truncate the last byte of the visitor's IP address.
- CNIL-exempt analytics trackers must have a lifetime of at most 13 months.
- When all CNIL exemption conditions are met, analytics moves from an opt-in regime to an opt-out regime.
- One third-party provider may offer comparative audience measurement to several publishers only if each publisher's data is collected, processed and stored independently and the trackers are independent.
- The CNIL notes that most large audience-measurement offerings do not fall within the exemption whatever their configuration, and points to self-configurable open-source tools such as Matomo.
- The CNIL sheet is based on the ePrivacy directive and may vary by country, so other national regulators may take different positions.

## How to apply it here
- For a simple site, prefer cookieless or first-party, single-site analytics limited to audience counts and A/B tests, with an opt-out link.
- Never join analytics data with account, email or cross-site data if the plan relies on the exemption.
- Configure IP truncation and a tracker lifetime of 13 months or less, and write both into the event plan.
- Send any plan that falls outside these conditions, or targets other countries, to privacy-compliance for a consent review.
