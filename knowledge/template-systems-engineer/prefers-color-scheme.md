# Light and dark themes with prefers-color-scheme

- Source: prefers-color-scheme CSS media feature — https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-color-scheme (accessed 2026-11-30)
- Publisher: Mozilla (MDN Web Docs)
- Licence: unconfirmed (no licence text in the page content read; MDN footer links to its source repository) · Copy in repo: link only

Why this matters for template-systems-engineer: every generated page must work in light and dark. This media feature is how the page follows the visitor's system theme without any script.

## Key facts
- The prefers-color-scheme CSS media feature detects whether the user has asked for a light or dark colour theme through an operating system or browser setting.
- prefers-color-scheme has two values: light and dark.
- prefers-color-scheme: light matches when the user prefers a light theme or has not expressed an active preference, so "no preference" behaves as light.
- prefers-color-scheme: dark matches when the user has said they prefer a dark interface.
- MDN shows two patterns for themes: light styles by default with an @media (prefers-color-scheme: dark) override, or dark styles by default with an @media (prefers-color-scheme: light) override.
- For embedded SVG images and iframes, prefers-color-scheme follows the color-scheme of the parent element in the embedding page, not only the operating system.
- An SVG file only reacts to the embedding page's colour scheme when it is used as an embedded image (for example through an img element), not when it is inlined in the HTML.
- prefers-color-scheme works inside cross-origin svg and iframe elements, meaning ones loaded from a different host than the page.
- Related tools for colour schemes are the CSS color-scheme property, the meta element with name="color-scheme", and the Sec-CH-Prefers-Color-Scheme client-hint HTTP header.
- prefers-color-scheme is Baseline "widely available" and has worked across browsers since January 2020.
- prefers-color-scheme is defined in the CSS Media Queries Level 5 specification.
- Firefox DevTools can simulate prefers-color-scheme for testing both themes.

## How to apply it here
- Define palette colours as CSS custom properties on :root, then redefine them inside an @media (prefers-color-scheme: dark) block, so blocks never hard-code colours.
- Add color-scheme: light dark so built-in form controls and scrollbars also match the theme.
- Check contrast of every palette in both themes, because the light default also covers visitors with no stated preference.
