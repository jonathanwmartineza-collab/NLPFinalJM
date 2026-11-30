# Accessible tap target size and spacing on the web

- Source: Accessible tap targets (web.dev) — https://web.dev/articles/accessible-tap-targets (accessed 2026-11-30)
- Publisher: Google (web.dev)
- Licence: CC-BY-4.0 (code samples Apache-2.0), stated on the page · Copy in repo: link only

Why this matters for mobile-engineer: "the buttons on my site are hard to tap on a phone" is one of this agent's most common requests; this page gives the sizes, spacing and CSS technique for fixing it without redesigning the icons.

## Key facts
- web.dev recommends a minimum touch target of about 48 by 48 device-independent pixels on a site with a properly set mobile viewport.
- A 48 by 48 pixel tap target corresponds to roughly 9 mm, about the size of a fingertip pad.
- web.dev recommends spacing touch targets about 8 pixels apart, horizontally and vertically, so pressing one target does not hit its neighbour.
- A small icon, for example 24 by 24 pixels, can keep its visual size while padding enlarges its tap target to 48 pixels.
- web.dev's example gives links padding of .2em by default and .8em inside @media (any-pointer: coarse), so only touch users get the larger targets.
- The CSS pointer and any-pointer media features return fine for a mouse or trackpad (including one paired to a phone or tablet over Bluetooth) and coarse for a touchscreen of any size.
- To enlarge tap targets for all touchscreen users, web.dev advises testing the pointer media features for coarse.
- For tap targets sized in em or rem, check the real computed pixel size in browser developer tools: the Computed pane in Chrome DevTools or the Layout panel in Firefox DevTools.
- The web.dev accessible tap targets article was last updated on 2020-03-31.

## How to apply it here
- Audit every icon button, close button and inline link in mobile layouts; give each a 48 px hit area with padding or a pseudo-element, not a bigger icon.
- Add at least 8 px between adjacent targets in toolbars, pagination and lists.
- Use @media (any-pointer: coarse) for touch-specific spacing, and verify the computed size in devtools before reporting the fix as done.
- Because the article dates from 2020, pair it with the current WCAG target-size criteria when quoting compliance.
