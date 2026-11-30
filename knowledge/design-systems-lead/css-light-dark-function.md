# The CSS light-dark() function for theme tokens

- Source: light-dark() CSS function — https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/light-dark (accessed 2026-11-30)
- Publisher: MDN Web Docs (Mozilla)
- Licence: CC-BY-SA-2.5 (prose; code samples CC0-1.0) · Copy in repo: link only

Why this matters for design-systems-lead: light-dark() lets one semantic token hold both its light and dark value in a single declaration, which is a compact alternative to duplicating every token inside a prefers-color-scheme media query.

## Key facts
- The CSS light-dark() function takes two colours (or two images) and returns the first or second according to the active colour scheme, with no prefers-color-scheme media query needed.
- light-dark() returns its first value when the used colour scheme is light or no preference is set, and its second value when the used colour scheme is dark.
- light-dark() only switches if color-scheme is set to light dark, usually on the :root pseudo-class; without that declaration the function never picks the dark value.
- light-dark() accepts custom properties as arguments, for example light-dark(var(--light-bg), var(--dark-bg)), so primitive tokens can feed a semantic token.
- The image form of light-dark() accepts two image values such as url() or gradients, and the keyword none, which produces a fully transparent image with no natural size.
- Setting color-scheme: light or color-scheme: dark on a section forces light-dark() inside that section to the matching value, regardless of the system setting.
- MDN notes that forcing a section's scheme should generally not be done, because a user who has set a preference should usually not have it overridden.
- The colour form of light-dark() is Baseline widely available since May 2024 (Chrome 123, Firefox 120, Safari 17.5).
- The image form of light-dark() is much newer (Chrome 150, Firefox 150, Safari 27) and Samsung Internet does not support it, so test it with @supports before relying on it.
- light-dark() is defined in CSS Color Module Level 5.

## How to apply it here
- For a semantic token, write --color-text-default: light-dark(var(--gray-900), var(--gray-50)) once instead of maintaining two blocks; keep a [data-theme] override by setting color-scheme on the root element.
- Keep the contrast check per theme: light-dark() makes the pairs shorter to write, but each resolved light and dark pair still needs its own 4.5:1 (text) or 3:1 (UI) check.
- Use only the colour form in production for broad support; feature-detect the image form with @supports.
