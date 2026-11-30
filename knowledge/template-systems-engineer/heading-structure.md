# Heading ranks and page structure for generated pages

- Source: Headings (Page Structure Tutorial) — https://www.w3.org/WAI/tutorials/page-structure/headings/index.html (accessed 2026-11-30)
- Publisher: W3C Web Accessibility Initiative (WAI), Education and Outreach Working Group
- Licence: W3C permissive licence for WAI material ("Permission to Use WAI Material"; software under the W3C Software License), as stated in the page footer · Copy in repo: link only

Why this matters for template-systems-engineer: a small model filling blocks cannot be trusted to choose heading levels. The renderer must assign them so the outline is always valid, and this tutorial gives the rules.

## Key facts
- HTML headings run from h1, the most important, to h6, the least important, and they show how page content is organised.
- Browsers, plug-ins and assistive technologies use headings for in-page navigation, so heading structure is part of accessibility, not just styling.
- A heading of equal or higher rank starts a new section, and a heading of lower rank starts a subsection inside the section above it.
- The W3C headings tutorial says to avoid skipping heading levels where possible: an h2 should not be followed directly by an h4.
- Skipping heading levels is acceptable when closing subsections: a new h2 section may follow an h4.
- In fixed page areas such as sidebars, heading ranks should stay the same on every page instead of changing with the content area.
- When the main heading comes before the navigation, the h1 is the first heading and the navigation, sidebar, footer and main-content section headings are all h2.
- When the main heading comes after the navigation, the main content heading is still the h1 and the navigation, sidebar and footer headings are h2.
- Both W3C examples use a single h1 for the page with h2 headings for the sections under it.
- Headings can label page regions: tying a visible heading to its region with aria-labelledby helps all users.
- Page headings relate to WCAG success criteria 1.3.1 Info and Relationships (Level A), 2.4.1 Bypass Blocks (Level A), 2.4.6 Headings and Labels (Level AA) and 2.4.10 Section Headings (Level AAA).
- Related WCAG techniques include H42 (using h1 to h6 for headings), H69 (heading elements at the start of each section), G130 (descriptive headings) and G141 (organising a page with headings).

## How to apply it here
- Let the renderer, not the model, choose heading levels: the hero title is the only h1, each block title is an h2, and items inside a block (cards, FAQ questions, plan names) are h3.
- Never emit an empty heading; if a block has no title, fall back to a default title from the schema rather than skipping the h2.
- Check generated pages with an automated accessibility test for heading order after any change to the block library.
