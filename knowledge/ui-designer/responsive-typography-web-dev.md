# Responsive typography: fluid sizes with clamp(), line length, line height and web fonts

- Source: Typography (Learn Responsive Design) — https://web.dev/learn/design/typography (accessed 2026-11-30)
- Publisher: Google (web.dev)
- Licence: CC BY 4.0 for text, Apache 2.0 for code samples (as stated on the page) · Copy in repo: link only

Why this matters for ui-designer: visitors ask for fonts and type that feel premium yet stay readable; this page gives concrete CSS rules for size, measure, leading and font loading that a type system should follow.

## Key facts
- web.dev typography default behaviour: without author styles, browsers apply their own user agent stylesheet and wrap text at the screen edge, so web text is responsive by default but not necessarily comfortable to read.
- web.dev typography breakpoint sizing: media queries can step the root font-size up as the viewport widens, for example 125% from 30em, 150% from 40em, 175% from 50em and 200% from 60em, though fixed steps feel jumpy.
- web.dev typography viewport units: never set font-size with a vw unit alone, because users then cannot resize the text; mix vw with a relative unit, as in calc(0.75rem + 1.5vw).
- web.dev typography clamp(): clamp(1rem, 0.75rem + 1.5vw, 2rem) lets text scale with the viewport while never going below 1rem (the user's preferred size) or above 2rem.
- web.dev typography line length: a measure of 45 to 75 characters is widely treated as satisfactory for single-column text, about 66 characters is regarded as ideal, and 40 to 50 characters suits multi-column layouts.
- web.dev typography measure in CSS: CSS has no line-length property, so limit the container with max-inline-size in relative units such as 66ch rather than a fixed pixel width like 700px.
- web.dev typography line height: shorter lines can take larger line-height values, but large line heights on long lines make it hard for the eye to find the next line; the example pairs 66ch with 1.65 and 45ch with 2.
- web.dev typography unitless line-height: use unitless values such as 1.5 rather than 24px so line height stays relative to font-size.
- web.dev typography hierarchy: build a typography scale into the design system to keep hierarchy clear across the interface.
- web.dev typography font format: load web fonts with @font-face and use the woff2 format, which is well supported and gives the best performance.
- web.dev typography performance: every extra web font file can slow page load, and how fast pixels appear is part of the user experience.
- web.dev typography preload: a link element with rel="preload", as="font", type="font/woff2" and the crossorigin attribute starts the font download early; crossorigin is needed even for self-hosted fonts.
- web.dev typography font-display: swap shows a fallback font then replaces it whenever the web font arrives, while fallback waits briefly and keeps the system font if the web font is late.
- web.dev typography variable fonts: one variable font file holds a range of weights or styles; it is bigger than one static file but usually smaller than several, so it pays off when many weights are used.

## How to apply it here
- Set body text with clamp() and a 1rem floor, and cap reading columns at roughly 60 to 70ch.
- Limit the type system to one or two families, prefer a variable font when using three or more weights, and preload only the font used above the fold.
- Use unitless line heights near 1.5 for body copy and tighter values for large display headings.
