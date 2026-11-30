# Brand colours and text contrast: WCAG 2.2 SC 1.4.3 and the logotype exception

- Source: Understanding SC 1.4.3 Contrast (Minimum) (Level AA) — https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html (accessed 2026-11-30)
- Publisher: W3C Web Accessibility Initiative (WAI)
- Licence: unconfirmed (W3C-published page; licence footer not checked) · Copy in repo: link only

Why this matters for brand-director: every colour strategy needs contrast notes for text use. This page states exactly which brand text is exempt (logos) and which is not (brand-guideline colours used for ordinary text).

## Key facts
- WCAG 2.2 SC 1.4.3 Contrast (Minimum), Level AA, requires a contrast ratio of at least 4.5:1 for text and images of text against their background.
- Under WCAG 2.2 SC 1.4.3, large-scale text and images of large-scale text need only 3:1.
- WCAG defines large-scale text as at least 18 point, or 14 point bold; at 1pt = 1.333px that is about 24px regular or 18.5px bold.
- WCAG 2.2 SC 1.4.3 has a logotype exception: text that is part of a logo or brand name has no contrast requirement.
- Understanding SC 1.4.3 states that, apart from logos and logotypes, text with too little contrast because of corporate identity or brand guidelines is not exempt.
- Understanding SC 1.4.3 says logos shown at low contrast by author choice, such as greyed-out client logos that brighten on hover, are not exempt and fail.
- When a logo acts as a link or other control, Understanding SC 1.4.3 encourages a logo variant with sufficient contrast or an equivalent control that meets contrast.
- The WCAG contrast ratio is (L1 + 0.05) / (L2 + 0.05), where L1 is the relative luminance of the lighter colour and L2 of the darker; ratios range from 1:1 to 21:1.
- Understanding SC 1.4.3 says contrast thresholds must not be rounded: 4.499:1 does not meet 4.5:1.
- WCAG chose 4.5:1 for Level AA to compensate for vision of about 20/40, and 7:1 for Level AAA (SC 1.4.6) for vision of about 20/80.
- Understanding SC 1.4.3 notes that thin or unusual fonts can render fainter than their CSS colour because of anti-aliasing, so heavier fonts or extra contrast are encouraged.
- Under WCAG, specifying a text colour without a background colour, or the reverse, is a failure (F24), because the user's default colour is unknown.
- Under WCAG, text that is part of an inactive (disabled) control, pure decoration, or a picture with significant other visual content has no contrast requirement.

## How to apply it here
- Give every brand colour a role and test it as text on white and on the dark background; if the hero colour fails 4.5:1, reserve it for large headings (3:1), fills or the logo itself.
- Do not rely on the logotype exception for a header logo that links home; provide a version that meets contrast.
- Avoid greyed-out "trusted by" logo strips on landing pages unless the default state meets contrast.
