# LocalBusiness structured data for shops, bakeries and restaurants

- Source: Local business (LocalBusiness) structured data — https://developers.google.com/search/docs/appearance/structured-data/local-business (accessed 2026-11-30)
- Publisher: Google (Google Search Central)
- Licence: CC-BY-4.0 (code samples Apache-2.0), stated in the page footer · Copy in repo: link only

Why this matters for performance-seo-engineer: "How do I get my bakery website to show up on Google?" is one of this agent's example prompts. LocalBusiness markup is how a small business tells Google its name, address, hours and phone in a machine-readable way.

## Key facts
- Google's LocalBusiness structured data has only two required properties: name (the business name) and address (a PostalAddress filled in as completely as possible).
- Use the most specific LocalBusiness subtype available, such as Restaurant, DaySpa or HealthClub; several types can be given as an array.
- LocalBusiness geo should give latitude and longitude with at least 5 decimal places.
- LocalBusiness telephone should be the primary contact number including the country and area codes.
- LocalBusiness url should be a working, fully qualified URL for that specific location.
- LocalBusiness priceRange must be under 100 characters, such as "$$$" or a numeric range.
- For food businesses, Google recommends a fully qualified menu URL in the menu property and the cuisine in servesCuisine.
- LocalBusiness aggregateRating and review are only for sites that collect reviews of other local businesses, not for a business reviewing itself.
- openingHoursSpecification takes dayOfWeek (full day names such as "Monday"), opens and closes in hh:mm:ss time format, as one object or an array.
- For a business open 24 hours, set opens to "00:00" and closes to "23:59"; for a day closed all day, set both opens and closes to "00:00".
- Hours that run past midnight, such as Saturday 18:00 to 03:00, go in one OpeningHoursSpecification object.
- Seasonal hours or holiday closures use validFrom and validThrough in YYYY-MM-DD format; without them the hours apply all year.
- Breaking Google's structured data guidelines can lead to a manual action, which requires a fix and a reconsideration request.
- Google's testing steps for LocalBusiness markup: validate with the Rich Results Test, deploy a few pages, check them with the URL Inspection tool, make sure robots.txt, noindex or a login does not block Google, then allow several days and submit a sitemap.

## How to apply it here
- For a small-business page, put the name, address, phone and opening hours in visible text and mirror the same values in LocalBusiness JSON-LD.
- Keep one source of truth for hours and phone so the visible page and the markup never drift apart.
