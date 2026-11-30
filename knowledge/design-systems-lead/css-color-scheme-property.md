# The CSS color-scheme property for light and dark themes

- Source: color-scheme CSS property — https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/color-scheme (accessed 2026-11-30)
- Publisher: MDN Web Docs (Mozilla)
- Licence: CC-BY-SA-2.5 (prose; code samples CC0-1.0) · Copy in repo: link only

Why this matters for design-systems-lead: a dark theme built only from custom properties still leaves browser-drawn parts (scrollbars, form controls, the page canvas) light. The color-scheme property is the switch that tells the browser which schemes a theme supports.

## Key facts
- The CSS color-scheme property lets an element declare which colour schemes it can be rendered in comfortably; it applies to all elements and text, is inherited, and its initial value is normal.
- Setting CSS color-scheme makes the browser adapt four things: the canvas surface colour, default scrollbar and interaction UI colours, default form-control colours, and other browser UI such as spellcheck underlines.
- The CSS color-scheme property only changes browser-provided UI; authors must still use the prefers-color-scheme media feature (or light-dark()) to restyle their own elements.
- The color-scheme keyword values are normal, light, dark and only; light and dark can be combined, as in color-scheme: light dark.
- The color-scheme value normal means the element uses the page's colour-scheme settings, or the page's default colours if none are set.
- The color-scheme keyword only forbids the browser from overriding the scheme for that element; color-scheme: only light on :root or an element opts out of Chrome's Auto Dark Theme.
- To opt a whole page into the user's preference, MDN recommends declaring color-scheme: light dark on the :root element.
- Different regions can declare different schemes, for example a header with color-scheme: only light and a footer with only dark, while main uses light dark.
- MDN advises also adding the meta name="color-scheme" tag in the head, before any CSS, so the browser knows the preferred scheme early and avoids an unwanted flash during page load.
- The CSS color-scheme property is Baseline widely available since January 2022 (Chrome 81, Firefox 96, Safari 13); the only keyword arrived in Chrome 98.
- The color-scheme property is specified in CSS Color Adjustment Module Level 1, and its animation type is discrete.

## How to apply it here
- Put color-scheme: light dark on :root in the token stylesheet, and set color-scheme: dark (or light) on the [data-theme] override so a manual toggle also flips scrollbars and form controls.
- Add the matching meta color-scheme tag in index.html so dark-mode visitors do not see a white flash before CSS loads.
- Use only light or only dark sparingly, for a region that genuinely cannot adapt, and document why in the theme notes.
