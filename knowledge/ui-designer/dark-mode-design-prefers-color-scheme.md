# Designing dark mode: prefers-color-scheme, color-scheme, images, icons and opt-out

- Source: prefers-color-scheme: Hello darkness, my old friend — https://web.dev/articles/prefers-color-scheme (accessed 2026-11-30)
- Publisher: Google (web.dev)
- Licence: CC BY 4.0 for text, Apache 2.0 for code samples (as stated on the page) · Copy in repo: link only

Why this matters for ui-designer: a premium-looking site is expected to have a considered dark theme; this article gives practical rules for colour, imagery, icons, loading and user choice in dark mode.

## Key facts
- web.dev dark mode motivation: when asked why they want dark mode, people most often say it is easier on the eyes, followed by it being elegant and beautiful, so for most users it is an aesthetic choice.
- web.dev dark mode accessibility: some people, for example users with low vision, need dark mode; research cited in the article found low-vision users disliked inverted images but many preferred light text on a dark background.
- web.dev dark mode media query: the prefers-color-scheme media feature takes the value light (dark text on light background) or dark (light text on dark background), set through the operating system or browser.
- web.dev dark mode color-scheme property: declaring color-scheme: light dark tells the browser which themes the page supports, so it can render form fields, scrollbars and highlight colours to match.
- web.dev dark mode naming: name CSS variables by role, for example --accent-color rather than --highlight-yellow, because a colour that is yellow in light mode may not be yellow in dark mode.
- web.dev dark mode loading: split theme CSS into light.css and dark.css loaded with link media queries, so the non-matching theme loads at lowest priority instead of blocking rendering.
- web.dev dark mode pure white: avoid pure white text on dark backgrounds to prevent glowing and bleeding; a slightly darker white such as rgb(250, 250, 250) works well.
- web.dev dark mode photos: user research found most people prefer slightly less vibrant images in dark mode, so photos can be re-coloured with a CSS filter such as grayscale(50%) stored in a variable.
- web.dev dark mode icons: inversion works well for most icons even though people dislike it for photos; the example uses invert(100%) in dark mode with different inversion amounts on hover.
- web.dev dark mode inline SVG: inline or use-referenced SVG icons can set fill or stroke to currentColor so they follow the text colour of each theme automatically.
- web.dev dark mode art direction: a picture element with source media="(prefers-color-scheme: dark)" can serve a different image in dark mode when re-colouring is not good enough.
- web.dev dark mode opt-out: follow prefers-color-scheme by default but let visitors override it with a remembered light or dark toggle, since some keep their OS dark yet prefer light web pages.
- web.dev dark mode theme-color: since Chromium 93 and Safari 15, a meta theme-color element can carry a media attribute so the browser UI colour differs between light and dark modes.
- web.dev dark mode testing: Chrome DevTools can emulate prefers-color-scheme for the current tab through the Rendering panel's emulate CSS media feature option.

## How to apply it here
- Define semantic tokens (background, surface, text, accent) once and remap only their values under the dark media query and an explicit theme attribute.
- Use off-white text and slightly desaturated accents in dark mode, then re-check every pair for 4.5:1 text contrast.
- Offer a visible theme toggle that remembers the choice, and test both themes in DevTools emulation before shipping.
