# Landmark regions: structuring a page for navigation

- Source: Landmark Regions (ARIA Authoring Practices Guide) — https://www.w3.org/WAI/ARIA/apg/practices/landmark-regions/ (accessed 2026-11-30)
- Publisher: W3C Web Accessibility Initiative (ARIA Authoring Practices Guide)
- Licence: W3C permissive licence rules (W3C Software License), as stated in the page footer · Copy in repo: link only

Why this matters for ux-architect: a wireframe's regions (header, navigation, main, sidebar, footer, search) become landmarks that screen reader users jump between. Naming those regions correctly in the wireframe makes the page structure usable without a mouse.

## Key facts
- The ARIA Authoring Practices Guide says all perceivable content on a page should sit inside a landmark region, and each region should have a meaningful role.
- APG landmark design has three steps: identify the logical areas of the page (often visible through alignment and spacing), assign a role to each area based on its content, then label the areas.
- In APG landmark guidance, banner, main, complementary and contentinfo should be top-level landmarks; other landmarks can be nested to show parent and child relationships.
- The HTML header element in body context maps to the banner landmark, which holds site-oriented content such as the logo and site search; a page should have one banner.
- The HTML main element maps to the main landmark, which identifies the primary content; a page should have one main landmark.
- The HTML footer element in body context maps to the contentinfo landmark, typically holding copyright and links to privacy and accessibility statements; a page should have one contentinfo.
- The HTML nav element maps to the navigation landmark, for groups of links used to navigate the site or page; several navigation landmarks are allowed if each has a unique label.
- The HTML aside element maps to the complementary landmark, for supporting content that still makes sense when separated from the main content.
- The HTML search element maps to the search landmark, which should be used for search instead of a form landmark.
- A form element becomes a form landmark only when it has an accessible name, and the APG says that name should be visible to everyone, for example a heading.
- A section element becomes a region landmark only when it has an accessible name; the APG reserves region for important content that the named landmarks do not describe.
- When a landmark role appears more than once on a page, each instance needs a unique label, except instances with identical content and purpose, such as duplicate pagination controls.
- APG labelling rule: if a landmark area starts with a heading, use aria-labelledby to point to it; otherwise use aria-label.
- APG labelling rule: do not include the role name in a landmark label, because "Site Navigation" would be announced as "Site Navigation Navigation"; the label should be "Site".
- The APG says not to wrap modal dialog content in a landmark, because the dialog already provides a name and boundaries.

## How to apply it here
- Annotate every wireframe with its landmarks: header (banner), nav, main, aside, footer (contentinfo), search.
- When a page has two navigation menus (for example primary and footer), give each a distinct label in the spec.
- Check that nothing important sits outside a landmark in the layout.
