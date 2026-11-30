# Rendering on the web: static, server-side, client-side and hydration

- Source: Rendering on the Web — https://web.dev/articles/rendering-on-the-web (accessed 2026-11-30; page last updated 2026-01-05)
- Publisher: Google (web.dev)
- Licence: CC BY 4.0 (code samples Apache 2.0) · Copy in repo: link only

Why this matters for software-architect: the stack table chooses between a static site, a client-rendered SPA and a server-rendered framework. This article defines those options and the performance and SEO trade-offs behind the choice.

## Key facts
- Static rendering generates HTML at build time, usually one file per URL; prerendering runs a client-side app at build time and saves its initial state as HTML.
- Server-side rendering (SSR) renders the app on the server for each navigation and sends HTML; client-side rendering (CSR) renders in the browser with JavaScript that changes the DOM.
- Hydration means client scripts add state and interactivity to server-rendered HTML; rehydration keeps updating that DOM with the latest state after the first hydration.
- Streaming SSR sends HTML in chunks that the browser renders as they arrive; React's asynchronous renderToPipeableStream() supports it, while renderToString() is synchronous and can be slow.
- Static rendering gives a fast First Contentful Paint and a consistently fast Time to First Byte (TTFB), because pages are not generated per request and can be cached on CDNs.
- The downside of static rendering is that every possible URL needs its own HTML file, which is hard or impossible for large sites or unpredictable URLs.
- Server-side rendering usually gives a fast FCP and less JavaScript, but generating pages per request can increase TTFB; SSR handles live data and personalisation that static rendering cannot.
- Client-side rendering is hard to keep fast on mobile because JavaScript grows with the app and hurts INP; web.dev recommends a tight JavaScript budget, code-splitting, lazy-loading and service-worker app-shell caching.
- web.dev calls full rehydration "one app for the price of two": pages can look interactive but ignore input until scripts load, and real-site data shows rehydration is rarely the best option.
- Progressive rehydration activates parts of a server-rendered page over time; partial rehydration turns mostly static parts into inert HTML but has proven difficult to implement.
- Trisomorphic rendering uses streaming SSR for first loads and a service worker to render HTML for later navigations.
- For SEO, web.dev says crawlers can run JavaScript but have rendering limitations, so CSR can rank but needs extra testing; SSR or static HTML gives crawlers a complete page.
- web.dev suggests two quick tests for a static page: disable JavaScript to see what still works, and throttle the network in DevTools to see how much JavaScript loads before the page is interactive.
- web.dev's conclusion: measure bottlenecks first, and consider whether static or server-side rendering covers most needs before choosing full client-side rendering.

## How to apply it here
- Content and landing pages: static rendering on a CDN host; logged-in dashboards: a client-rendered SPA is fine because SEO does not matter there.
- Public dynamic pages that must rank in search need SSR or static generation; record the choice and the SEO reason in an ADR.
- Set a JavaScript budget for any client-rendered app and check INP on a mid-range phone.
