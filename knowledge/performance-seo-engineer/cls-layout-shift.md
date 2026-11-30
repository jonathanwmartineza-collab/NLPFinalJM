# Cumulative Layout Shift: how it is scored and what causes it

- Source: Cumulative Layout Shift (CLS) — https://web.dev/articles/cls (accessed 2026-11-30)
- Publisher: Google (web.dev)
- Licence: CC-BY-4.0 (code samples Apache-2.0), stated in the page footer · Copy in repo: link only

Why this matters for performance-seo-engineer: a "jumpy" page is a CLS problem. Knowing exactly how CLS is computed lets the agent say which shifts count, which are excused, and what to change.

## Key facts
- Cumulative Layout Shift (CLS) is a stable Core Web Vital for visual stability: good is 0.1 or less, needs improvement is above 0.1 up to 0.25, and poor is above 0.25, at the 75th percentile of page loads.
- CLS is the largest burst of layout shift scores during the page's whole lifetime, not the sum of all shifts; older CLS versions summed every shift.
- A CLS session window groups shifts that happen less than 1 second apart, and one session window lasts at most 5 seconds; the window with the highest total becomes the CLS value.
- A layout shift score equals the impact fraction multiplied by the distance fraction; for example an impact fraction of 0.75 and a distance fraction of 0.25 give 0.1875.
- The impact fraction is the visible area that unstable elements cover across the previous and current frame, divided by the viewport area.
- The distance fraction is the largest distance any unstable element moved, divided by the viewport's larger dimension (width or height).
- A layout shift only happens when an existing visible element changes its start position; adding a new element or growing an element without moving others is not a layout shift.
- Layout shifts within 500 ms of a discrete user input (tap, click or keypress) get the hadRecentInput flag and are excluded from CLS; scrolls, drags and pinch-zoom do not set that flag.
- Common causes of CLS are images or videos without dimensions, web fonts that render larger or smaller than their fallback, ads or widgets that resize, content loaded asynchronously, and elements inserted above existing content.
- Animate with CSS transform (scale and translate) instead of changing height, width, top, right, bottom or left, because transform animations do not cause layout shifts; respect prefers-reduced-motion.
- Lab tools (Chrome DevTools, Lighthouse, PageSpeed Insights lab section, WebPageTest) only see shifts during page load and may under-report CLS compared with field data.
- In JavaScript, a PerformanceObserver observing type "layout-shift" with buffered true reports entries from the Layout Instability API; the web-vitals library's onCLS does the session-window maths.
- A page restored from the back/forward cache resets CLS to zero, and pages loaded in the background should not report CLS.
- Development machines often hide layout shift, because test images are cached and local API calls are faster than real networks.

## How to apply it here
- Give every image, video and embed width and height attributes or a CSS aspect-ratio so its box is reserved before it loads.
- Reserve space for content that arrives later, such as a streamed chat reply or a banner, and never insert it above what the reader is looking at.
- Test CLS on a throttled real or emulated phone against the production build, not only on a fast development machine.
