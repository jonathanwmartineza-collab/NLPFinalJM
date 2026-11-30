# Web font best practices: loading, delivery and font-display

- Source: Best practices for fonts — https://web.dev/articles/font-best-practices (accessed 2026-11-30)
- Publisher: Google (web.dev)
- Licence: CC-BY-4.0 (code samples Apache-2.0), stated in the page footer · Copy in repo: link only

Why this matters for performance-seo-engineer: custom fonts delay text and cause layout shifts. These rules decide whether to use a web font at all, how to load it, and which font-display value to pick.

## Key facts
- Web fonts can delay First Contentful Paint and sometimes Largest Contentful Paint, because browsers often hide text until the font loads, and a font swap can cause Cumulative Layout Shift.
- By default Chromium and Firefox block text for up to 3 seconds while a web font loads, and Safari blocks indefinitely; the font-display descriptor changes this per @font-face rule.
- font-display: swap has a 0 ms block period and an infinite swap period, so text shows at once in the fallback font and swaps when the web font arrives.
- font-display: optional has a 100 ms block period and no swap period, so a late web font is simply not used; web.dev recommends it when performance matters most because it avoids swap layout shifts.
- font-display: fallback has a 100 ms block period and a 3 second swap period; font-display: block has a 2 to 3 second block period and an infinite swap period.
- web.dev suggests combining font-display values: swap for branding and distinctive headings, optional for body text.
- Inline font declarations and critical CSS in the head so the browser finds fonts without waiting for an external stylesheet, but do not inline the font files themselves.
- For third-party fonts, add link rel="preconnect" to the stylesheet origin and a second preconnect with the crossorigin attribute to the font-file origin, because font files need CORS.
- Preloading fonts takes bandwidth from other resources and ignores unicode-range, so preload only the most important font and only in a single format.
- WOFF2 uses Brotli and compresses about 30% better than WOFF; web.dev's advice is to serve only WOFF2.
- Subsetting removes unused glyphs, and the unicode-range descriptor makes the browser download a font file only when the page uses characters in that range; Latin fonts have about 100 to 1,000 glyphs, CJK fonts over 10,000.
- Self-hosting fonts removes a third-party connection but must also apply subsetting and WOFF2 that font services do automatically; check the font licence allows subsetting and self-hosting.
- The system-ui font stack needs no download and works well for body text; variable fonts replace several weight files with one larger file and pay off only when many weights are used.
- Replace icon fonts with SVG icons, which avoids odd fallback glyphs and improves accessibility; the CSS size-adjust descriptor reduces the shift between fallback and web font.

## How to apply it here
- Start with the system-ui stack; add a web font only with a written reason, as one WOFF2 family, subset to the characters needed.
- Use font-display: optional for body text and swap only for a brand heading, and tune the fallback with size-adjust to limit CLS.
