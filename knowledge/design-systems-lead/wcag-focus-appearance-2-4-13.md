# WCAG 2.2 SC 2.4.13 Focus Appearance: sizing a focus-ring token

- Source: Understanding SC 2.4.13 Focus Appearance (Level AAA) — https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html (accessed 2026-11-30)
- Publisher: W3C Web Accessibility Initiative (WAI)
- Licence: unconfirmed (W3C-published page; licence footer not checked) · Copy in repo: link only

Why this matters for design-systems-lead: the focus ring is a shared token used by every interactive component. SC 2.4.13 gives measurable size and contrast numbers for it, and explains how it differs from Non-text Contrast.

## Key facts
- WCAG 2.2 SC 2.4.13 Focus Appearance is a Level AAA success criterion; it goes beyond SC 2.4.7 Focus Visible, which only requires that a visible focus indicator exists.
- WCAG 2.2 SC 2.4.13 requires an area of the focus indicator at least as large as a 2 CSS pixel thick perimeter of the unfocused component.
- WCAG 2.2 SC 2.4.13 requires that area to have a contrast ratio of at least 3:1 between the same pixels in the focused and unfocused states (a change of contrast).
- SC 2.4.13 Focus Appearance does not apply when the focus indicator is set by the browser and cannot be adjusted, or when the author has not modified the indicator or its background.
- Understanding SC 2.4.13 says the simplest way to meet the size rule is a solid outline at least 2px thick around the component; the CSS outline and outline-offset properties are commonly used.
- Understanding SC 2.4.13 shows that a 2px indicator inset inside the component fails the area rule and would need to be at least 3px thick to pass.
- Understanding SC 2.4.13 example: a 90px by 30px button needs a focus indicator area of at least 480 square px; the perimeter formula for a rectangle is 4h + 4w.
- Understanding SC 2.4.13 says shadow and glow effects outside the component's content, background or border do not count as part of the component when measuring its perimeter.
- Under SC 2.4.13, only the part of an indicator that reaches the 3:1 change of contrast counts towards the area; a 1px black plus 1px grey double outline fails.
- Understanding SC 2.4.13 example: changing a black button background to #555 on focus fails, because that change does not reach 3:1, while changing it to white passes.
- Focus indicators are also subject to SC 1.4.11 Non-text Contrast, which needs adjacent contrast between the indicator and neighbouring colours, whereas SC 2.4.13 measures the change between states.
- Understanding SC 2.4.13 notes that HTML select elements fall under the user-agent exception, because authors cannot adjust their focus and selection styling.
- Understanding SC 2.4.13 recommends focus indicators that scale with the control's width and height, so responsive size changes do not break the area rule.

## How to apply it here
- Define focus tokens as a solid outline of at least 2px with an outline-offset, coloured so it reaches 3:1 against both the page background and the component in every theme.
- Avoid box-shadow-only focus rings: with a soft shadow only the part reaching 3:1 counts towards the area, and forced-colors mode removes box-shadow entirely.
- Record the focus colour's ratios in the token's $description for each theme.
