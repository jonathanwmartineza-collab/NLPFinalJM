# The viewport meta element for mobile-ready generated pages

- Source: meta name="viewport" — https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Viewport_meta_element (accessed 2026-11-30)
- Publisher: Mozilla (MDN Web Docs)
- Licence: Creative Commons licence, as stated in the page footer (content by mozilla.org contributors) · Copy in repo: link only

Why this matters for template-systems-engineer: generated pages must work from 360 px up. Without the right viewport tag, phones render the page as a shrunken desktop page and the responsive CSS never applies.

## Key facts
- The viewport meta element is a meta tag with name="viewport" whose required content attribute holds a comma-separated list of key=value pairs that hint how the viewport should be sized.
- Without a viewport meta element, some mobile browsers render the page in a virtual viewport wider than the screen (MDN's example is 980 px on a 640 px screen) and shrink it, so narrow media queries never apply.
- MDN's recommended viewport tag is a meta element with name="viewport" and content="width=device-width".
- Adding initial-scale=1 to the viewport tag makes the page start at 100% zoom; without it the browser chooses the initial zoom and may zoom out when content overflows horizontally.
- The viewport width key accepts a whole number from 1 to 10000 pixels or device-width, the screen width in CSS pixels, and it sets the size of the vw unit.
- The viewport keys initial-scale, minimum-scale and maximum-scale take values from 0.0 to 10.0, and minimum-scale must not exceed maximum-scale or behaviour is undefined.
- The viewport key user-scalable defaults to yes; browsers may ignore user-scalable, minimum-scale and maximum-scale, and iOS 10 and later ignore them by default.
- MDN warns that user-scalable=no stops people with low vision from reading the page; WCAG requires at least 2× zoom and best practice is to support at least 5×.
- The viewport key interactive-widget controls how an on-screen keyboard affects the page: resizes-visual (default), resizes-content or overlays-content.
- The viewport key viewport-fit takes auto, contain or cover; with cover, use the env() safe-area inset variables so content is not hidden by notches.
- Browsers map several hardware pixels to one CSS pixel on dense screens: the default ratio is 1.0 below 200 dpi, 1.5 from 200 to 300 dpi, and floor(density divided by 150 dpi) above 300 dpi.
- With initial-scale=1 on high-density screens, text stays sharp but bitmap images may not use the full screen resolution unless larger source images are provided.

## How to apply it here
- Put a viewport meta element with width=device-width and initial-scale=1 in every generated page head, and never emit user-scalable=no or a maximum-scale that blocks zoom.
- Pair the tag with CSS that avoids horizontal overflow at 360 px, so the browser never needs to zoom out.
