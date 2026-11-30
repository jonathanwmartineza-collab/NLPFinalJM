# CSS env(): safe areas, keyboard, title bar and foldables

- Source: env() (MDN CSS reference) — https://developer.mozilla.org/en-US/docs/Web/CSS/env (accessed 2026-11-30)
- Publisher: Mozilla (MDN Web Docs)
- Licence: CC-BY-SA-2.5 (or any later version; code samples CC0), per MDN's attribution and licensing page · Copy in repo: link only

Why this matters for mobile-engineer: notches, rounded corners, home indicators, on-screen keyboards and foldable hinges all cover content on phones; the CSS env() variables are how a web app or PWA keeps buttons clear of them.

## Key facts
- The CSS env() function inserts user-agent-defined, globally scoped environment variables, unlike custom properties, which authors define and insert with var().
- MDN marks CSS env() Baseline Widely available, supported across browsers since January 2020, though some individual variables have varying support.
- CSS env() takes an optional fallback after the first comma, as in env(safe-area-inset-right, 1em); the fallback is used when the variable name is not recognised.
- CSS env() variable names are case-sensitive, so env(SAFE-AREA-INSET-LEFT) is not recognised and falls back.
- If an env() value turns out invalid after substitution and has no fallback, the declaration is not ignored; the property falls back to its initial or inherited value, which may not be what was intended.
- CSS env(safe-area-inset-top), -right, -bottom and -left give the safe distance from each viewport edge so content is not cut off by non-rectangular displays; each is 0 on a plain rectangular viewport and a positive px value otherwise.
- CSS env(safe-area-max-inset-*) variables are constants giving the maximum safe-area insets when all dynamic browser UI is retracted, while safe-area-inset-* values change with the visible area.
- MDN's sticky footer example adds env(safe-area-inset-bottom) to the bottom padding, calc(1em + env(safe-area-inset-bottom)), so footer buttons stay clear of device UI.
- CSS env(keyboard-inset-top), -right, -bottom, -left, -width and -height describe the on-screen virtual keyboard and are defined by the VirtualKeyboard API.
- CSS env(titlebar-area-x), -y, -width and -height describe the title bar area in desktop PWAs that use the window-controls-overlay display_override manifest field, so content avoids the minimise, maximise and close buttons.
- CSS env(viewport-segment-width), -height, -top, -right, -bottom and -left take two indices for foldable or hinged devices and exist only when the viewport has two or more segments; env(viewport-segment-width 1 0) is the right-hand segment's width.
- CSS env(preferred-text-scale) returns the user's preferred text scaling factor; MDN prefers the meta name="text-scale" tag where possible and warns that using both scales em and rem text twice.

## How to apply it here
- Pad fixed headers, bottom bars and floating buttons with the matching safe-area-inset value plus a fallback, and test on a notched phone in landscape.
- Note that MDN's env() page does not describe the viewport meta tag; read the viewport note for viewport-fit before promising edge-to-edge layouts.
