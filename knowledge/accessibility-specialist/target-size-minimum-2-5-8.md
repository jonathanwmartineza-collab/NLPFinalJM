# Target Size (Minimum), WCAG 2.2 SC 2.5.8: the 24 px rule and its spacing test

- Source: Understanding Success Criterion 2.5.8: Target Size (Minimum) — https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html (accessed 2026-11-30)
- Publisher: W3C Web Accessibility Initiative (WAI)
- Licence: W3C Software and Document License (WAI page footer's permissive licence) · Copy in repo: link only

Why this matters for accessibility-specialist: icon buttons, chips, close crosses and dense toolbars are where small targets fail; 2.5.8 is new in WCAG 2.2 and needs a measured, not eyeballed, verdict.

## Key facts
- WCAG 2.2 SC 2.5.8 Target Size (Minimum) is Level AA and requires pointer targets of at least 24 by 24 CSS pixels unless one of five exceptions applies.
- WCAG SC 2.5.8 exceptions are: Spacing, Equivalent (another control on the same page does the same job and passes), Inline (target in a sentence or limited by line-height), User Agent Control (browser default size not modified), and Essential (presentation essential or legally required).
- WCAG SC 2.5.8 spacing test: centre a 24 CSS pixel diameter circle on the bounding box of each undersized target; the target passes only if its circle does not intersect another target or another undersized target's circle.
- WCAG SC 2.5.8 worked example: a row of 20 by 20 px icon buttons with 4 px gaps passes by spacing, while the same 20 by 20 px buttons with no gap fail because their circles intersect.
- WCAG SC 2.5.8 size test: a target meets the size requirement only if a solid 24 by 24 CSS pixel square, aligned to the page axes, fits completely inside it; a 24 px circle with rounded edges is therefore undersized.
- WCAG SC 2.5.8 and zoom: the requirement is independent of zoom, so authors cannot claim a pass on the grounds that users can zoom in.
- WCAG SC 2.5.8 overlap rule: when targets overlap, the overlapping area is not counted toward target size unless both targets perform the same action or open the same page.
- WCAG SC 2.5.8 obscured targets: the rule does not apply to targets while they are covered by content the user or a script opened, such as a combobox list, modal dialog or cookie banner, but it does apply to targets inside that new content.
- WCAG SC 2.5.8 sliders: a target that selects a value by position, such as a slider, a colour gradient picker or an editable text area, counts as one target.
- WCAG SC 2.5.8 dropdown menus: menu items 24 CSS px tall (text plus padding) pass, while items only 18 CSS px tall fail because the spacing circles hit neighbouring items.
- WCAG SC 2.5.8 custom scrollbars: an author-restyled scrollbar loses the User Agent Control exception, so a link placed right beside a narrow custom scrollbar can fail.
- WCAG SC 2.5.8 versus 2.5.5: the AA minimum of 24 by 24 px was chosen because it covers all pointer types, while SC 2.5.5 Target Size (Enhanced) at AAA uses 44 by 44 CSS px.
- WCAG SC 2.5.8 sufficient technique C42 uses min-height and min-width on the target container to guarantee enough size or spacing.
- WCAG SC 2.5.8 benefits people with hand tremors, spasticity or quadriplegia, users of specialised pointing devices, one-handed users and people on shaky public transport.

## How to apply it here
- Measure every icon-only button, chip close control and pagination link in devtools; record width, height and the gap to the nearest target in the finding.
- Recommend min-width and min-height of 24 px (C42) as the default fix, and 44 px for primary touch controls as a stronger target.
- Do not fail links inside paragraphs under 2.5.8; the Inline exception covers them.
