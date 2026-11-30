# Responsive theming: browser theme colour, manifest colours, custom properties and accent-color

- Source: Theming (Learn Responsive Design) — https://web.dev/learn/design/theming (accessed 2026-11-30)
- Publisher: Google (web.dev)
- Licence: CC BY 4.0 for text, Apache 2.0 for code samples (as stated on the page) · Copy in repo: link only

Why this matters for ui-designer: a brand palette has to reach past the page into the browser chrome, home-screen shortcut, form controls and dark mode; this guide shows the small set of hooks that carry brand colour everywhere.

## Key facts
- web.dev theming responsive branding: branding itself can be responsive, adapting the site's presentation to the user's preferences and extending it into the browser interface.
- web.dev theming theme-color meta: a meta element named theme-color in the document head suggests a colour from the site palette, and some browsers tint their interface with it.
- web.dev theming changing theme-color: JavaScript can update theme-color, but frequent or jarring changes to the browser's colours can overwhelm users, so any change should be subtle.
- web.dev theming web app manifest: a JSON manifest linked with rel="manifest" can set theme_color and background_color, which the browser uses for the shortcut when someone adds the site to a home screen.
- web.dev theming theme-color per scheme: two theme-color meta elements with media="(prefers-color-scheme: light)" and media="(prefers-color-scheme: dark)" give the browser interface a different colour for each mode.
- web.dev theming SVG favicon: the prefers-color-scheme media feature also works inside SVG, so an SVG favicon can adjust itself for dark mode.
- web.dev theming custom properties: storing colours in custom properties such as --page-color and --ink-color means a prefers-color-scheme media query only swaps the values instead of repeating every selector.
- web.dev theming inline SVG colours: inline SVG can use the same custom properties for stroke and fill, so icons change colour with the rest of the page.
- web.dev theming photo filter: in dark mode a CSS filter such as brightness(.8) contrast(1.2) on images subtly tones down photographs.
- web.dev theming image swap: a picture element with a source using media="(prefers-color-scheme: dark)" can swap an image entirely, such as a map with a darker colour scheme.
- web.dev theming form defaults: setting color-scheme to light, and to dark inside the dark media query, lets the browser give form fields matching default styling; a supported-color-schemes meta element is the HTML route shown.
- web.dev theming accent-color: the accent-color property styles checkboxes, radio buttons and some other form fields with a brand colour.
- web.dev theming subdued dark accents: dark themes commonly use more subdued brand colours, so accent-color can change in dark mode, for example red in light mode and pink in dark mode, ideally through a --highlight-color custom property.

## How to apply it here
- Keep page, ink and accent colours as role-named custom properties and drive accent-color, SVG icons and body colours from them in both modes.
- Add light and dark theme-color meta elements and matching manifest colours so the browser chrome and home-screen shortcut carry the brand.
- Soften the accent and slightly dim photographs in dark mode, then re-check every text and control pair for contrast.
