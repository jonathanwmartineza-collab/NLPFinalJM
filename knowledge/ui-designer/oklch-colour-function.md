# OKLCH colour in CSS: perceptual lightness, chroma, hue and relative colours

- Source: oklch() CSS function (MDN Web Docs) — https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/oklch (accessed 2026-11-30)
- Publisher: Mozilla (MDN Web Docs)
- Licence: CC BY-SA 2.5 for MDN prose (MDN's stated content licence); code samples CC0 · Copy in repo: link only

Why this matters for ui-designer: building a palette with even steps, tinted neutrals and dark-mode variants is far easier in a perceptual colour space; oklch() lets a designer change lightness without the hue drifting.

## Key facts
- CSS oklch() definition: oklch() expresses a colour in the Oklab colour space using cylindrical coordinates, keeping Oklab's L axis and adding polar chroma (C) and hue (H).
- CSS oklch() baseline status: oklch() is Baseline widely available, working across browsers since May 2023 (Chrome and Edge 111, Firefox 113, Safari 15.4).
- CSS oklch() L channel: L is perceived lightness from 0 (black) to 1 (white), or 0% to 100%; it differs from the L in hsl(), which is lightness relative to other colours rather than perceived brightness.
- CSS oklch() C channel: chroma is roughly the amount of colour, with a minimum useful value of 0 and a practical maximum around 0.5; in oklch(), 100% chroma equals 0.4, not 1.
- CSS oklch() H channel: H is a hue angle in degrees, and hue angles in Oklab differ from hsl(), where 0deg is red.
- CSS oklch() alpha: an optional alpha after a slash, such as oklch(59.69% 0.156 49.77 / 0.5), sets opacity from 0 to 1 and defaults to 100%.
- CSS oklch() syntax example: oklch(40.1% 0.123 21.57) is an absolute OKLCH colour with 40.1% lightness, 0.123 chroma and a 21.57 degree hue.
- CSS oklch() near-grey: reducing chroma to 0.01 gives an almost grey version of a hue, and chroma 0 at the same lightness gives identical greys for every hue.
- CSS oklch() relative colour syntax: oklch(from <color> l c h) converts any origin colour into OKLCH channels that can be reused or recalculated with calc().
- CSS oklch() tint and shade recipe: oklch(from var(--base-color) calc(l + 0.15) c h) lightens a base colour by 0.15 lightness, and calc(l - 0.15) darkens it, keeping the same chroma and hue.
- CSS oklch() relative channel ranges: in relative syntax, l resolves to a number from 0 to 1, c from 0 to 0.4, h from 0 to 360 and alpha from 0 to 1.
- CSS oklch() calc rule: because relative channels resolve to plain numbers, calculations must add numbers, for example calc(l + 0.1), not percentages or angles.
- CSS oklch() relative colour support: relative OKLCH colours arrived later than oklch() itself, in Chrome 122, Firefox 128 and Safari 18.
- CSS oklch() specifications: oklch() is defined in CSS Color Module Level 4, and relative OKLCH colour syntax in CSS Color Module Level 5.

## How to apply it here
- Define brand primitives in oklch() and build a ramp by stepping L evenly while holding C and H, then check every text pair against WCAG contrast, since perceived lightness is not the WCAG luminance formula.
- Derive hover, pressed and dark-mode variants with relative colour syntax from one base token instead of hand-picking hex values.
- Keep a hex or rgb() fallback for browsers older than the versions listed, especially for relative colour syntax.
