# Content-Security-Policy header: directives, fallbacks and keywords

- Source: Content-Security-Policy (CSP) header — https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy (accessed 2026-11-30)
- Publisher: Mozilla (MDN Web Docs)
- Licence: CC BY-SA 2.5 (MDN prose, as stated by MDN) · Copy in repo: link only

Why this matters for devops-engineer: the CSP is set as a Netlify response header, and a wrong directive silently blocks scripts, WebAssembly, workers or model downloads; knowing the fallback rules is how a blocked resource gets diagnosed.

## Key facts
- The Content-Security-Policy response header lists policy directives separated by semicolons and controls which resources a browser may load for a page, mainly to guard against cross-site scripting.
- In a Content-Security-Policy, default-src is the fallback for every fetch directive that is not set, such as img-src, font-src, connect-src and script-src.
- In a Content-Security-Policy, connect-src controls URLs loaded through script interfaces such as fetch, so a site that downloads files from another host at run time must list that host in connect-src.
- In a Content-Security-Policy, script-src covers JavaScript and WebAssembly and is the fallback for script-src-elem and script-src-attr; style-src is the fallback for style-src-elem and style-src-attr.
- In a Content-Security-Policy, worker-src controls Worker, SharedWorker and ServiceWorker scripts, and child-src is its fallback.
- When a Content-Security-Policy contains default-src or script-src, inline scripts, inline event handlers, eval-like functions and WebAssembly compilation are blocked by default.
- The Content-Security-Policy keyword 'wasm-unsafe-eval' allows WebAssembly compilation without allowing general JavaScript eval, unlike 'unsafe-eval' which allows both.
- The Content-Security-Policy keyword 'self' allows same-origin resources, and keywords such as 'self', 'none' and 'unsafe-inline' must be written inside single quotes.
- A Content-Security-Policy host source path ending in a slash matches as a prefix, while a path without a trailing slash matches only that exact path.
- When a Content-Security-Policy directive holds a nonce or a hash, the browser ignores 'unsafe-inline' in that directive.
- When a page receives several Content-Security-Policy policies, each is enforced independently and later ones can only restrict further, so one policy's connect-src 'none' blocks connections even if another allows them.
- Web workers are generally not governed by the creating page's Content-Security-Policy; a worker needs its own CSP header on the worker script response, except blob: and data: workers, which inherit the creator's policy.
- Content-Security-Policy-Report-Only reports violations without blocking them, which allows testing a policy before enforcing it.
- The Content-Security-Policy report-uri directive is deprecated in favour of report-to, and MDN suggests sending both until report-to is broadly supported.

## How to apply it here
- A site that runs an in-browser model needs WebAssembly ('wasm-unsafe-eval' in script-src), worker permission, and every model or CDN host in connect-src; check the browser console for the blocked directive name.
- Set the CSP once in a single Netlify header rule for "/*", because two matching CSP headers combine into the stricter of both.
- Trial a tighter policy with Content-Security-Policy-Report-Only first, then switch to enforcing.
