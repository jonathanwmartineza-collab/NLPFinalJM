# Interface icons: SVG over bitmaps, icon-with-text, icon-only buttons and styling

- Source: Icons (Learn Responsive Design) — https://web.dev/learn/design/icons (accessed 2026-11-30)
- Publisher: Google (web.dev)
- Licence: CC BY 4.0 for text, Apache 2.0 for code samples (as stated on the page) · Copy in repo: link only

Why this matters for ui-designer: a consistent, crisp icon set is a large part of a polished interface; this guidance covers which format to use, when an icon needs a name, and how icons follow text colour and states.

## Key facts
- web.dev icons role: most images are content, but icons are part of the user interface and should scale and adapt in the same way as the interface text.
- web.dev icons formats: for non-photographic images the choice is PNG or SVG; both handle flat colour and transparent backgrounds, but a PNG usually needs several sizes plus srcset to be responsive.
- web.dev icons SVG scaling: SVG stores drawing instructions rather than pixels, so a single SVG renders crisply at every size and pixel density and needs no srcset or picture element.
- web.dev icons inline SVG: SVG markup can sit directly inside HTML, which saves a network request because the icon arrives with the page and allows the icon to be styled with CSS.
- web.dev icons icon with text: in a button or link that also has text, the icon is presentational and the text carries the meaning, so an img icon takes an empty alt attribute.
- web.dev icons CSS background option: a presentational icon beside text can also be placed with CSS background-image, using background-size and padding-inline-start to make room for it.
- web.dev icons aria-hidden: an inline SVG icon that sits beside visible text should carry aria-hidden="true" so assistive technology skips it.
- web.dev icons standalone meaning: icon-only buttons are risky because not everyone understands what a given icon means; text makes purpose clear, and testing with real users settles doubtful cases.
- web.dev icons standalone naming: an icon with no accompanying text is no longer presentational, so it must not be a CSS background and needs an accessible name in HTML.
- web.dev icons naming patterns: an icon-only button can be named by the img alt text (alt="Menu"), or by aria-label on the button with alt="" on the img or aria-hidden="true" on an inline SVG.
- web.dev icons styling: inline SVG parts can be styled like any element, for example a rect fill matching the button text colour, with matching hover and focus colours; an img-based icon cannot be styled this way.
- web.dev icons theming: inline SVG can follow light or dark themes and media queries without shipping a second asset.
- web.dev icons export: SVGs exported from graphic design tools should be run through an optimiser to remove unnecessary output.

## How to apply it here
- Ship one optimised inline SVG icon set drawn on a shared grid, with fill or stroke tied to the current text colour so icons follow themes and hover or focus states.
- Pair icons with visible text by default; mark those icons aria-hidden="true".
- Give every icon-only button an accessible name with aria-label, and keep icon-only controls for widely recognised symbols that have been tested with users.
