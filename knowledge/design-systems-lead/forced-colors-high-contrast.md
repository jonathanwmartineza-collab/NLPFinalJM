# forced-colors: keeping components usable in high-contrast modes

- Source: forced-colors CSS media feature — https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/forced-colors (accessed 2026-11-30)
- Publisher: MDN Web Docs (Mozilla)
- Licence: CC-BY-SA-2.5 (prose; code samples CC0-1.0) · Copy in repo: link only

Why this matters for design-systems-lead: in forced-colors mode the browser throws away most author colours, so components that rely on shadows or background colour for their edges and focus can vanish. The design system must test every component in this mode.

## Key facts
- The forced-colors media feature detects whether the browser is enforcing a user-chosen limited palette; Windows High Contrast mode is the common example.
- The forced-colors media feature has two values: none (colours are not forced) and active (the browser forces its palette and exposes it through CSS system colour keywords).
- When forced-colors is active, the browser sets prefers-color-scheme to light or dark based on the lightness of the Canvas system colour.
- In forced-colors mode, author values for color, background-color, border-color, outline-color, text-decoration-color, column-rule-color and SVG fill and stroke are replaced by system colours at paint time.
- In forced-colors mode, box-shadow and text-shadow are forced to none, background-image is forced to none unless it is url-based, color-scheme is forced to light dark and scrollbar-color to auto.
- Forced system colours depend on native semantics, not ARIA: a native button gets ButtonText, but a div with role="button" does not.
- In forced-colors mode the browser draws backplates behind text to keep it legible, which matters for text placed on images.
- The forced-color-adjust property set to none on an element exempts it from forced colours and also removes the text backplate.
- Authors can use system colour keywords (for example ButtonText, CanvasText) in forced-colors styles, and an explicitly specified system colour is used instead of the forced value.
- MDN warns against using forced-colors to build a separate design; the media feature is meant for small fixes where the default forcing makes part of a page illegible.
- The forced-colors media feature is Baseline widely available since September 2022 (Chrome 89, Firefox 89, Safari 16) and is defined in Media Queries Level 5.

## How to apply it here
- Any component whose boundary or focus ring is drawn with box-shadow needs a forced-colors: active rule that adds a real border or outline in a system colour such as ButtonText or Highlight.
- Prefer native elements (button, input, select) so the browser assigns the right system colours automatically.
- Avoid forced-color-adjust: none except for small swatches or charts where the colour itself is the content, and add a visible label there.
