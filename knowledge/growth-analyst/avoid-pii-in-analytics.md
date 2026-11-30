# Keeping personal data out of analytics (Google Analytics PII rules)

- Source: Best practices to avoid sending Personally Identifiable Information (PII) - Analytics Help — https://support.google.com/analytics/answer/6366371?hl=en (accessed 2026-11-30)
- Publisher: Google (Google Analytics Help Center)
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for growth-analyst: the most common analytics privacy failure is personal data leaking through URLs, form text or campaign tags. Google's policy page names the exact places PII slips in and the location precision allowed.

## Key facts
- Google policies mandate that no data be passed to Google Analytics that Google could use or recognise as personally identifiable information (PII).
- Google lists email addresses, personal mobile numbers and social security numbers as examples of PII that must not be sent to Google Analytics, and says the list is not exhaustive.
- Because laws vary by country, Google advises consulting an attorney when unsure whether a piece of information is PII.
- The basic Google Analytics page tag collects the page URL and page title of every page viewed, and PII is often sent by accident in these URLs and titles.
- Both the URL path and the URL query parameters sent to Google Analytics must be free of PII.
- Google Analytics data redaction, set in Admin for web data streams only, removes email addresses on a best-effort basis and removes URL query parameters that you specify.
- Visitors often type PII into search boxes and form fields, so site owners must strip PII from user-entered text before it reaches Google Analytics.
- Google says to take special care that no PII reaches Google Analytics through User ID overrides, custom dimensions, campaign dimensions and site search terms.
- The utm_source, utm_medium, utm_term, utm_campaign and utm_content campaign parameters must not contain PII.
- Data that permanently identifies a device, such as a non-resettable unique device identifier, must not be sent to Google Analytics.
- Google Analytics forbids GPS or fine-grained location, defined as any area smaller than 1 square mile, including any latitude and longitude data.
- Google notes that in some places, such as the UK, a postcode can map to a single home and therefore cannot be sent to Google Analytics.

## How to apply it here
- Never put emails, names, tokens or search text in URLs that analytics records; strip query strings before sending page locations.
- Do not send free-text inputs (search boxes, chat prompts, form fields) to analytics; send only categories or counts.
- Review every campaign link so utm values are campaign names only.
- Record location no finer than country or region, and never postcodes or coordinates.
