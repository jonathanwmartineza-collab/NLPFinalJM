# Optimizing Interaction to Next Paint (INP) phase by phase

- Source: Optimize Interaction to Next Paint — https://web.dev/articles/optimize-inp (accessed 2026-11-30)
- Publisher: Google (web.dev)
- Licence: CC-BY-4.0 (code samples Apache-2.0), stated in the page footer · Copy in repo: link only

Why this matters for performance-seo-engineer: a page that feels sluggish when tapped, or a chat that freezes while text streams, has an INP problem. This guide breaks each interaction into phases so the agent can name the slow one.

## Key facts
- Interaction to Next Paint (INP) is a stable Core Web Vital for responsiveness: good is 200 ms or less, poor is above 500 ms, and values in between need improvement, measured at the 75th percentile of page loads by mobile and desktop.
- The INP value for a visit is the longest qualifying interaction observed during the visit, sometimes ignoring outliers.
- An INP interaction has three phases that add up to its latency: input delay, processing duration and presentation delay.
- INP input delay runs from the user's tap, click or key press until event callbacks start; script loading, parsing and compiling, timers and overlapping interactions on the main thread make it longer.
- INP processing duration is the time event callbacks take to run to completion; the rule is to do as little work as possible inside callbacks.
- INP presentation delay runs from the end of the callbacks until the browser paints the next frame showing the result.
- Yielding to the main thread means splitting work into separate tasks, for example with setTimeout, so the browser can handle other input and render sooner.
- The refined yielding pattern for INP is to apply the visible UI update first in the event handler, then defer non-urgent work (word counts, spell checks, saving) with requestAnimationFrame combined with setTimeout(…, 0).
- Layout thrashing (forced synchronous layout) happens when JavaScript changes styles and then reads layout in the same task; Chrome DevTools marks those Recalculate Style or Layout tasks with a red triangle.
- Large DOM size raises rendering cost during load and during interactions, which increases INP presentation delay; flattening the DOM and adding elements only when needed both help.
- The CSS property content-visibility lazily renders elements as they near the viewport, reducing rendering work during load and interactions.
- Rendering large amounts of HTML with client-side JavaScript blocks yielding until parsing and rendering finish, whereas streamed server HTML is parsed incrementally with the browser yielding along the way.
- INP diagnosis should start from real-user monitoring (RUM) data, which names the interaction and its timing; CrUX in PageSpeed Insights gives INP without that context.
- In the lab, reproduce INP problems by testing common user flows and by interacting while the page is still loading, when the main thread is busiest.

## How to apply it here
- For streamed model output in a chat, batch DOM updates so the page paints at most once per animation frame instead of once per token.
- Keep heavy work such as model inference in a Web Worker so the main thread stays free for input.
- Lighthouse cannot measure INP on page load alone; use Total Blocking Time as the lab proxy and confirm with field data where it exists.
