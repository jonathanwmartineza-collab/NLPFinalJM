# Structured data for Google Search: formats, rules and testing

- Source: Introduction to structured data markup in Google Search — https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data (accessed 2026-11-30)
- Publisher: Google (Google Search Central)
- Licence: CC-BY-4.0 (code samples Apache-2.0), stated in the page footer · Copy in repo: link only

Why this matters for performance-seo-engineer: the agent is asked to add structured data so pages can earn richer search results. This page sets the format Google prefers, the rules markup must follow, and the order of testing.

## Key facts
- Structured data is a standardized format for giving information about a page and classifying its content, such as a recipe's ingredients, cooking time and calories.
- Structured data can make a page eligible for rich results in Google Search, but Google's wording is hedged ("can enable"), so rich results are never guaranteed.
- Google accepts three structured data formats: JSON-LD, Microdata and RDFa; all three are fine when valid, and Google recommends JSON-LD because it is easiest to maintain at scale.
- JSON-LD structured data sits in a script tag in the head or body, separate from the visible text, and can be injected by JavaScript or a CMS widget.
- Most Google Search structured data uses the schema.org vocabulary, but Google's Search Central documentation, not schema.org, decides how Search uses it.
- Markup from data-vocabulary.org is no longer eligible for Google rich results.
- Structured data must describe content that users can see on the page; do not create empty pages just to hold markup or describe hidden information.
- Every required property for a rich result feature must be present; fewer complete and accurate recommended properties are better than many incomplete or wrong ones.
- Markup that breaks the general structured data guidelines or a feature's own guidelines can become ineligible for rich result display.
- Google's case studies report that Rotten Tomatoes saw a 25% higher click-through rate on 100,000 pages with structured data, and Nestlé saw an 82% higher click-through rate on pages shown as rich results.
- Google's implementation order for structured data: pick a feature in the search gallery, follow its guide, validate with the Rich Results Test, then monitor the Rich result status reports in Search Console after deployment.
- Templating or serving changes can silently break structured data after launch, which is why Google says to keep watching the Search Console rich result reports.
- To measure structured data impact, Google suggests a before-and-after test over months of data, confirming with the URL Inspection tool that Google found the markup and comparing the Performance report by URL.

## How to apply it here
- Emit JSON-LD in a script element of type application/ld+json, built from the same data that renders the visible page, so the two cannot disagree.
- Run the Rich Results Test on the production URL before launch and record the result; never promise a client that rich results will appear.
