# Analytics event collection limits (Google Analytics 4)

- Source: Event collection limits - Analytics Help — https://support.google.com/analytics/answer/9267744?hl=en (accessed 2026-11-30)
- Publisher: Google (Google Analytics Help Center)
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for growth-analyst: an event plan has to fit the analytics tool's hard limits, or data is silently dropped. These numbers decide how many parameters an event can carry and how long names and values can be.

## Key facts
- Google Analytics 4 does not log events, event parameters or user properties that exceed its collection limits; for example it ignores the 26th user property and any event name over 40 characters.
- Google Analytics 4 collection limits apply per property; some can be raised by upgrading to Google Analytics 360, but event and parameter character limits cannot.
- A Google Analytics 4 event name can be at most 40 characters long.
- If a Google Analytics 4 event longer than 40 characters is marked as a key event, it is not reported as a key event because the appended "_c" suffix is lost.
- Google Analytics 4 allows at most 25 event parameters per event.
- A Google Analytics 4 event parameter name can be at most 40 characters, and an event parameter value at most 100 characters.
- Google Analytics 4 exceptions to the 100-character value limit: page_title up to 300 characters, page_referrer up to 420 characters and page_location up to 1,000 characters.
- Google Analytics 4 allows 25 user properties per property; user property names are limited to 24 characters and values to 36 characters.
- Google Analytics 4 User-ID values can be at most 256 characters.
- Google Analytics 4 app data streams allow 500 distinctly named events per app user, while web data streams have no limit on distinct event names; automatic and enhanced measurement events do not count.
- Google Analytics 4 limits each user to 2,000 distinct sessions per day, 10,000 conversions per day and 100,000 events per day for tag or SDK collection.
- An ecommerce event in Google Analytics 4 can carry up to 27 item-level custom parameters on top of the prescribed item parameters.
- Google Analytics 4 character limits are the same for single-width languages such as English and double-width languages such as Japanese, and use the encoded URL length.

## How to apply it here
- Keep each event name short and descriptive, well under 40 characters, so it can later be marked as a key event.
- Design each event with a handful of typed parameters, far below the 25-parameter cap, and keep values short codes rather than free text.
- Use few user properties; prefer event parameters, and never store personal data in either.
- Count encoded URL length when sending page locations with query strings, or strip query strings before sending.
