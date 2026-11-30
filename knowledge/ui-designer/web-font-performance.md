# Web fonts without slow or jumpy pages: loading, WOFF2, subsetting and font-display

- Source: Best practices for fonts — https://web.dev/articles/font-best-practices (accessed 2026-11-30)
- Publisher: Google (web.dev)
- Licence: CC BY 4.0 for text, Apache 2.0 for code samples (as stated on the page) · Copy in repo: link only

Why this matters for ui-designer: a distinctive typeface is one of the strongest visual choices, but every font file can delay text and shift layout; these rules let a designer pick fonts that look premium without hurting Core Web Vitals.

## Key facts
- web.dev font best practices impact: web fonts can delay text rendering, which delays First Contentful Paint and sometimes Largest Contentful Paint, and font swapping can cause layout shifts that raise Cumulative Layout Shift.
- web.dev font best practices @font-face: an @font-face declaration alone does not download a font; the file is fetched only when a style actually used on the page references that font family.
- web.dev font best practices preconnect: for third-party fonts, add rel="preconnect" hints in the head, with a separate preconnect carrying crossorigin for the font-file origin, because font files load over CORS.
- web.dev font best practices preload caution: preload makes fonts discoverable early but takes bandwidth from other resources, ignores unicode-range, and should be used for a single font format only.
- web.dev font best practices WOFF2: WOFF2 uses Brotli and compresses about 30% better than WOFF, has the widest browser support, and experts now recommend serving only WOFF2.
- web.dev font best practices subsetting: the unicode-range descriptor tells the browser which characters a font covers, so separate subsets (for example Latin and Cyrillic) download only when those characters appear.
- web.dev font best practices glyph counts: Latin fonts usually hold about 100 to 1000 glyphs while CJK fonts may exceed 10,000, so removing unused glyphs can shrink files a lot; check the font licence allows subsetting.
- web.dev font best practices fewer fonts: the fastest font is one never requested; font-family: system-ui uses the device's installed interface font and works well for body text.
- web.dev font best practices browser defaults: Chromium-based browsers and Firefox block text for up to 3 seconds while a web font loads, and Safari blocks indefinitely, unless font-display says otherwise.
- web.dev font best practices font-display values: block has a 2 to 3 second block and infinite swap; swap has 0 ms block and infinite swap; fallback has 100 ms block and 3 second swap; optional has 100 ms block and no swap.
- web.dev font best practices strategy: use optional when performance comes first, swap to show text fast while still using the web font, and block when text must appear in the web font; swap for brand display text with optional for body text is a valid mix.
- web.dev font best practices icon fonts: icon fonts cause large layout shifts and fallback characters can mean something else entirely, so replace icon fonts with SVG, which is also better for accessibility.
- web.dev font best practices size-adjust: the size-adjust descriptor can reduce the layout shift between a fallback font and the web font.

## How to apply it here
- Choose at most two families, ship WOFF2 only, subset to the scripts the site uses, and consider system-ui for body text with a web font for headings.
- Use font-display: swap for a display face and optional for body text, and tune a size-adjusted fallback so the swap barely moves the layout.
- Use inline SVG icons rather than an icon font.
