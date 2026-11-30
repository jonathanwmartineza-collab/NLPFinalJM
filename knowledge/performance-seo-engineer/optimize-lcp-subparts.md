# Optimizing Largest Contentful Paint by its four subparts

- Source: Optimize Largest Contentful Paint — https://web.dev/articles/optimize-lcp (accessed 2026-11-30)
- Publisher: Google (web.dev)
- Licence: CC-BY-4.0 (code samples Apache-2.0), stated in the page footer · Copy in repo: link only

Why this matters for performance-seo-engineer: "Why is my homepage so slow on my phone?" is usually an LCP problem. Splitting LCP into four subparts tells the agent which fix to try first instead of guessing.

## Key facts
- Largest Contentful Paint (LCP) is good at 2.5 seconds or less and poor above 4.0 seconds, judged for at least 75% of page visits; values in between need improvement.
- LCP splits into four subparts with no gap or overlap: Time to First Byte (TTFB), resource load delay, resource load duration and element render delay.
- web.dev's rough LCP budget is about 40% TTFB, under 10% resource load delay, about 40% resource load duration and under 10% element render delay; the two delay subparts should be near zero.
- The LCP resource should start loading at the same time as the first resource on the page, which means it must be discoverable in the initial HTML by the preload scanner.
- An LCP image is not discoverable early when JavaScript inserts the img element, when it lazy-loads through data-src or data-srcset, or when it is a CSS background image that is not preloaded.
- Never put loading="lazy" on the LCP image: web.dev says it always adds unnecessary resource load delay.
- Put fetchpriority="high" on the likely LCP img element, and on no more than one or two images; use fetchpriority="low" for off-screen images such as hidden carousel slides.
- For an LCP image referenced only from CSS or JavaScript, add a link rel="preload" with as="image" and fetchpriority="high" so the browser finds it early.
- Element render delay comes from render-blocking stylesheets, synchronous scripts in the head, the element not yet being in the DOM, A/B-testing scripts hiding content, and long main-thread tasks.
- To cut element render delay, remove unused CSS, defer non-critical CSS, minify critical CSS, inline only small stylesheets, and avoid synchronous head scripts.
- To reduce LCP resource load duration, serve the right image size in a modern format such as AVIF or WebP, compress it, use a CDN, and cache it with an efficient Cache-Control policy.
- Static generation or prerendering is generally better for LCP than server-side rendering on each request, because both make images discoverable without raising TTFB.
- To reduce TTFB, minimise redirects and avoid unique URL parameters (for example analytics tags) that stop a CDN from caching at the edge.
- Field data from real users or the Chrome User Experience Report (CrUX) should be preferred over lab tools when diagnosing LCP; PageSpeed Insights shows CrUX for mobile and desktop, by URL and origin.

## How to apply it here
- For a static site on a CDN such as Netlify, TTFB is usually small, so look first at resource load delay: is the hero image in the HTML, not lazy, and marked fetchpriority="high"?
- When the LCP element is text, check that it does not wait on a late web font or on JavaScript before it renders.
- Report LCP subparts from the Lighthouse "Largest Contentful Paint element" diagnostic alongside the score, so the fix matches the slow subpart.
