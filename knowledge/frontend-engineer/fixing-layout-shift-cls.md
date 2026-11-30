# Fixing layout shift (CLS) in the front end

- Source: Optimize Cumulative Layout Shift (web.dev) — https://web.dev/articles/optimize-cls (accessed 2026-11-30)
- Publisher: Google (web.dev)
- Licence: CC-BY-4.0 (code samples Apache-2.0), stated on the page · Copy in repo: link only

Why this matters for frontend-engineer: the front-end rules say "no layout shift"; this page lists the causes of Cumulative Layout Shift and the concrete HTML and CSS fixes for each.

## Key facts
- Cumulative Layout Shift (CLS) is a unitless Core Web Vitals score; good is 0.1 or less and poor is above 0.25, judged at the 75th percentile of page visits.
- The main causes of poor CLS are images without dimensions, ads, embeds and iframes without dimensions, content injected without reserved space, web fonts, and animations of layout properties.
- Layout shifts within 500 ms of user input are excluded from CLS, but shifts during scrolling or while hovering always count, even inside 500 ms.
- If content loads more than 500 ms after a click, for example after a network fetch, reserve its space at click time so the later shift is not counted.
- web.dev's CLS rule for media: always put width and height attributes on img and video elements, or reserve space with CSS aspect-ratio.
- Browsers derive an aspect ratio from img width and height attributes; pairing them with CSS height: auto and width or max-width: 100% keeps images responsive without shift.
- For responsive images with srcset, every variant should share the same aspect ratio; for art direction, Chrome, Firefox and Safari support width and height on picture source elements.
- For ads, embeds and iframes, reserve space with min-height or aspect-ratio using the smallest expected size, and show a placeholder instead of collapsing the slot when nothing loads.
- Banners, cookie notices and late UI should use a placeholder or skeleton of the final size, or be overlaid out of the document flow; late content placed near the top of the viewport causes bigger shifts.
- For feeds, web.dev suggests a fixed-size container, a user-triggered "Load more" button with prefetching, or loading offscreen with a notice.
- Animating top, left, box-shadow or box-sizing can trigger layout shifts; animate transform (translate, scale, rotate) instead, since composited translate animations do not count toward CLS.
- Web fonts cause CLS through fallback-font swaps; mitigations are font-display: optional, a close fallback font, the size-adjust, ascent-override, descent-override and line-gap-override descriptors, and preloading critical fonts.
- Pages eligible for the back/forward cache (bfcache) restore exactly as left, avoiding repeat shifts on back and forward navigation.
- Lab tools like Lighthouse mostly measure load-time CLS, while field data (CrUX) covers the whole page lifecycle; if they disagree, post-load shifts are the likely cause.

## How to apply it here
- Give every image, skeleton and async panel its final size before data arrives, and animate only transform and opacity.
- When field CLS is worse than Lighthouse, test interactions and late-loading panels, not just the first load.
