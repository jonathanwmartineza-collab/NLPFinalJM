# Brand typefaces on the web: loading, WOFF2, subsetting and font-display

- Source: Best practices for fonts — https://web.dev/articles/font-best-practices (accessed 2026-11-30)
- Publisher: web.dev (Google)
- Licence: CC-BY-4.0 (page content; code samples Apache-2.0, as stated on the page) · Copy in repo: link only

Why this matters for brand-director: a brand type pairing (display plus text) lands on a landing page as web fonts. How they load affects whether the hero headline appears quickly and without layout shift, so typeface choice and delivery belong together.

## Key facts
- web.dev says web fonts can delay text rendering, which can delay First Contentful Paint and sometimes Largest Contentful Paint, and font swapping can cause layout shifts that hurt Cumulative Layout Shift.
- An @font-face declaration does not by itself download a font; web.dev explains the font is fetched only when styling used on the page references it.
- web.dev says most sites benefit from inlining @font-face declarations and critical CSS in the document head so the browser discovers fonts sooner.
- For fonts from a third-party origin, web.dev recommends preconnect hints, with a separate preconnect carrying the crossorigin attribute because font files are fetched over CORS.
- web.dev advises caution with preload for fonts: it takes resources from other downloads and ignores unicode-range, though it helps when fonts sit in external stylesheets.
- web.dev says WOFF2 has the widest support and best compression, about 30% smaller than WOFF thanks to Brotli, and notes experts now recommend serving only WOFF2.
- web.dev explains subsetting: the unicode-range descriptor tells the browser which characters a font file covers, and Latin fonts usually hold about 100 to 1000 glyphs while CJK fonts may exceed 10,000.
- web.dev says to always check a font's licence to confirm it allows subsetting and self-hosting.
- web.dev says self-hosting is only likely to beat third-party font hosting when the site uses a CDN and HTTP/2.
- web.dev recommends fewer web fonts: system-ui needs no download and suits body text, and one variable font can replace several weight files, though variable files are larger.
- web.dev says Chromium and Firefox block text for up to 3 seconds while a web font loads, and Safari blocks indefinitely, unless font-display changes this.
- web.dev's font-display table: block has a 2 to 3 second block period, swap 0ms, fallback 100ms block with a 3 second swap window, and optional 100ms with no swap.
- web.dev suggests font-display: swap for branding and distinctive elements and font-display: optional for body text, and recommends replacing icon fonts with SVG for layout stability and accessibility.
- web.dev points to the size-adjust descriptor to reduce the layout shift between a fallback font and the web font.

## How to apply it here
- Propose at most two brand typefaces (display plus text), or one variable font, and suggest system-ui for body text when speed matters most.
- For a one-shot landing page with no external requests, use system font stacks or an inline-subsetted wordmark drawn as SVG, and note which OFL font the owner could self-host later.
- Draw the logo and icons as SVG rather than with an icon font.
