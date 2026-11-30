# Layout grids in CSS: tracks, fr units, minmax(), gaps, areas and subgrid

- Source: Basic concepts of grid layout (MDN Web Docs) — https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout/Basic_concepts (accessed 2026-11-30)
- Publisher: Mozilla (MDN Web Docs)
- Licence: CC BY-SA 2.5 for MDN prose (MDN's stated content licence); code samples CC0 · Copy in repo: link only

Why this matters for ui-designer: a visual design's column grid has to be expressed in CSS; knowing how grid tracks, fractions, gutters and subgrid behave lets a designer specify layouts that build exactly as drawn.

## Key facts
- CSS grid layout definition: CSS grid layout is a two-dimensional system of intersecting row and column lines, usable for whole page regions or small interface components.
- CSS grid container: declaring display: grid or display: inline-grid makes an element a grid container, and only its direct children become grid items.
- CSS grid tracks: a grid track is the space between two adjacent grid lines, defined with grid-template-columns and grid-template-rows, or the grid and grid-template shorthands.
- CSS grid fr unit: the fr unit is a fraction of the grid container's free space, so grid-template-columns: 1fr 1fr 1fr makes three equal columns that grow and shrink together.
- CSS grid unequal fractions: 2fr 1fr 1fr splits free space into four parts, giving two parts to the first track and one to each of the others.
- CSS grid mixed sizing: in 500px 1fr 2fr, the fixed 500px track is removed from the available space first, and the remainder is shared one third and two thirds.
- CSS grid repeat(): repeat(3, 1fr) equals 1fr 1fr 1fr, and 20px repeat(6, 1fr) 20px builds an 8-column grid with fixed outer tracks.
- CSS grid explicit and implicit grids: tracks defined in grid-template-* form the explicit grid; extra rows or columns created for overflow content form the implicit grid and are auto-sized unless grid-auto-rows or grid-auto-columns set a size.
- CSS grid minmax(): grid-auto-rows: minmax(100px, auto) keeps rows at least 100px tall but lets them grow to fit their content.
- CSS grid lines: you define tracks, and grid then numbers the lines; a three-column grid has four column lines, numbered from the left in left-to-right languages and from the right in right-to-left languages.
- CSS grid placement shorthand: grid-column: 1 / 4 places an item from column line 1 to line 4, and the end value can be omitted when an item spans only one track.
- CSS grid areas: items spanning several cells form a grid area, and grid areas must be rectangular, so L-shaped areas are impossible.
- CSS grid gutters: column-gap, row-gap and the gap shorthand create gutters; gap space is subtracted before fr tracks are sized, and nothing can be placed inside a gap.
- CSS grid nesting and subgrid: a nested grid normally ignores the parent's tracks and gap, while grid-template-columns: subgrid makes the nested grid reuse the parent's column tracks so lines align.

## How to apply it here
- Express a 12-column design grid as repeat(12, 1fr) with a gap token from the spacing scale, and let cards span whole column counts.
- Use subgrid for card rows so titles, prices and buttons line up across cards of different content lengths.
- Prefer minmax() and fr over fixed pixel widths so the layout reflows at narrow widths and high zoom without horizontal scrolling.
