# Landmark regions for generated page templates

- Source: Landmark Regions (ARIA Authoring Practices Guide) — https://www.w3.org/WAI/ARIA/apg/practices/landmark-regions/ (accessed 2026-11-30)
- Publisher: W3C Web Accessibility Initiative (WAI)
- Licence: W3C permissive licence for WAI material ("Permission to Use WAI Material"; software under the W3C Software License), as stated in the page footer · Copy in repo: link only

Why this matters for template-systems-engineer: every rendered page must be accessible by construction. Landmarks decide which wrapper element each block gets, so screen-reader users can jump between header, navigation, main content and footer.

## Key facts
- The ARIA Authoring Practices Guide says all perceivable content on a page should sit inside a landmark region, and each region should have a meaningful role.
- The banner, main and contentinfo landmarks should each appear once per page and be top-level, not nested inside other landmarks.
- The HTML header element maps to the banner landmark only when its context is the body; a header inside article, aside, main, nav or section is not a banner.
- The HTML footer element maps to the contentinfo landmark only when its context is the body, with the same exclusions as header.
- The HTML main element maps to the main landmark, the nav element to navigation, the aside element to complementary, and the search element to the search landmark.
- An HTML section element becomes a region landmark only when it has an accessible name from aria-labelledby, aria-label or title; region landmarks must always be labelled.
- An HTML form element becomes a form landmark only when it has an accessible name; search forms should use the search landmark instead.
- When the same landmark role appears more than once, such as two nav elements, each one needs a unique label; identical copies such as repeated pagination controls may share a label.
- A landmark that appears only once on a page may not need a label.
- The preferred way to label a landmark is aria-labelledby pointing at the region's visible heading; use aria-label only when there is no heading.
- A landmark label should not repeat the role name: label a navigation "Site", not "Site Navigation", because screen readers already announce the role.
- The complementary landmark (aside) should be top-level; if its content is unrelated to the main content, a more general region is preferred.
- Do not wrap modal dialog content in a landmark, because the dialog already provides a name and boundaries.
- Screen readers let keyboard users move between landmarks, and landmarks can serve as targets for skip links.

## How to apply it here
- Give the renderer a fixed page skeleton: one header (banner), one nav if there are links, one main holding all content blocks, one footer (contentinfo).
- Render each content block as a section with aria-labelledby pointing at the block's own heading id, so every block is a named region.
- Render a contact block as a form labelled by its heading, and never emit a second main or a header nested in a block where a banner is expected.
