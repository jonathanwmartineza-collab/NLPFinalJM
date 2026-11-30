# Accessible data tables for schedule, pricing and comparison blocks

- Source: Tables Tutorial — https://w3.org/WAI/tutorials/tables (accessed 2026-11-30)
- Publisher: W3C Web Accessibility Initiative (WAI), Education and Outreach Working Group
- Licence: W3C permissive licence for WAI material ("Permission to Use WAI Material"; software under the W3C Software License), as stated in the page footer · Copy in repo: link only

Why this matters for template-systems-engineer: schedule tables, opening hours and plan comparisons are common page blocks. The renderer must mark up header cells correctly so screen-reader users keep their place.

## Key facts
- The W3C tables tutorial says data tables need structural markup linking header cells to data cells, because visual cues alone do not make a table accessible.
- With correct table markup, screen-reader users hear the row and column headers as they move between cells, so they keep context.
- People who use custom stylesheets, change text size or colours, or view data as lists also depend on properly structured table code.
- In an HTML data table, header cells use the th element and data cells use the td element.
- A table with one header (row or column headers that are easy to tell apart) needs only th and td elements.
- A table with two headers (a header row and a header column) should set scope="col" on column headers and scope="row" on row headers.
- A table with irregular headers, where header cells span several rows or columns, uses the scope values colgroup and rowgroup to define the groups.
- A table with multi-level headers, where several header cells apply to one data cell, links cells explicitly with id attributes on headers and the headers attribute on data cells.
- A table caption names the table's overall topic and is useful in most situations; a summary gives orientation hints for complex tables.
- The W3C tables tutorial covers data tables only and says tables should generally not be used for page layout; CSS should handle visual layout.
- Table markup in PDF and word-processing formats is often lost when files are converted.
- Accessible table markup supports WCAG success criterion 1.3.1 Info and Relationships (Level A).

## How to apply it here
- Render a schedule or comparison block as a real table element with a caption from the block title, th scope="col" for the header row and th scope="row" for the first column.
- Keep generated tables to simple one- or two-header shapes so the schema never needs id and headers wiring.
- Wrap wide tables in a horizontally scrollable container so the page itself does not overflow at 360 px.
