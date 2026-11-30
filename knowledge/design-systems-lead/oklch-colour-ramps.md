# oklch(): building perceptual colour ramps for tokens

- Source: oklch() CSS function — https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/oklch (accessed 2026-11-30)
- Publisher: MDN Web Docs (Mozilla)
- Licence: CC-BY-SA-2.5 (prose; code samples CC0-1.0) · Copy in repo: link only

Why this matters for design-systems-lead: colour ramps (50 to 950) are built in OKLCH because its lightness channel tracks perceived brightness, so steps look even across hues. Knowing the exact ranges of L, C and H avoids out-of-range tokens.

## Key facts
- The CSS oklch() function expresses a colour in the Oklab colour space using cylindrical coordinates: perceived lightness L, chroma C and hue H, plus optional alpha after a slash.
- In oklch(), L is a number from 0 to 1 or a percentage from 0% to 100%, where 0 is black and 1 is white, and it measures perceived lightness.
- The L in oklch() is the brightness we visually perceive, which is different from the L in hsl(), where lightness is relative to other colours.
- In oklch(), C (chroma) has a minimum useful value of 0, is theoretically unbounded but in practice does not exceed 0.5, and 100% equals 0.4 rather than 1.
- In oklch(), H is a hue angle; hue angles differ between sRGB (hsl, hwb), CIELAB (lch) and Oklab (oklch), so an hsl hue number cannot be reused as an oklch hue.
- MDN's hue note: in hsl() 0deg is red, whereas in the CIELab colour space 0deg corresponds to magenta and red is approximately 41deg.
- Setting oklch() chroma to 0 produces a pure grey at that lightness; MDN's example lowers chroma from 0.4 to 0.01 to go from fully saturated to almost grey.
- The oklch() alpha channel defaults to 100% (fully opaque) when omitted; oklch(50% 0.5 20 / 0.4) is 40% opaque.
- Relative colour syntax, oklch(from var(--base) calc(l + 0.15) c h), derives lighter or darker variants of a base colour by changing only the lightness channel.
- In relative oklch() syntax the origin channels resolve to plain numbers (l 0 to 1, c 0 to 0.4, h 0 to 360), so calc() must add numbers, not percentages.
- Absolute oklch() colours are Baseline widely available since May 2023 (Chrome 111, Firefox 113, Safari 15.4); relative oklch colours need Chrome 122, Firefox 128 or Safari 18.
- oklch() is defined in CSS Color Module Level 4, and the relative oklch syntax in CSS Color Module Level 5.

## How to apply it here
- Build each primitive ramp by holding hue fixed, stepping L evenly (for example 0.97 down to 0.25) and tapering chroma at the light and dark ends, then record the sRGB hex next to each step for tools that need it.
- Keep the token file's colour value in sRGB for portability and use oklch() as the design method; still check every semantic pair with the WCAG contrast formula, because equal OKLCH lightness is not a contrast guarantee.
- Use relative oklch() for hover and active states only where the support floor allows it, with a static fallback.
