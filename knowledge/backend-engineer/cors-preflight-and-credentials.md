# CORS: simple requests, preflight and credentials

- Source: Cross-Origin Resource Sharing (CORS) - HTTP | MDN — https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS (accessed 2026-11-30)
- Publisher: Mozilla (MDN Web Docs)
- Licence: CC-BY-SA-2.5 (prose; code samples CC0-1.0) · Copy in repo: link only

Why this matters for backend-engineer: as soon as a front end calls an API on another origin, CORS errors appear; the agent must know when a preflight happens, which headers to answer with, and why a wildcard breaks cookies.

## Key facts
- CORS (Cross-Origin Resource Sharing) is an HTTP-header mechanism that lets a server tell browsers which other origins (scheme, domain and port) may read its responses; fetch() and XMLHttpRequest otherwise follow the same-origin policy.
- CORS error details are hidden from JavaScript for security; the script only sees that an error happened, and the browser console shows the real reason.
- A CORS "simple request" needs no preflight: the method is GET, HEAD or POST, only CORS-safelisted headers are set, and Content-Type is application/x-www-form-urlencoded, multipart/form-data or text/plain.
- A cross-origin POST with Content-Type application/json, or any custom header such as X-PINGOTHER, triggers a CORS preflight request.
- A CORS preflight is an OPTIONS request carrying Access-Control-Request-Method and Access-Control-Request-Headers; the server answers with Access-Control-Allow-Origin, Access-Control-Allow-Methods and Access-Control-Allow-Headers.
- Access-Control-Max-Age says how many seconds a preflight result may be cached; the default is 5 seconds and each browser has its own maximum that overrides larger values.
- Cross-origin fetch() does not send cookies by default; the client must set credentials: "include", and the browser rejects the response unless the server sends Access-Control-Allow-Credentials: true.
- For a credentialed CORS request the server must not use the * wildcard in Access-Control-Allow-Origin, Access-Control-Allow-Headers, Access-Control-Allow-Methods or Access-Control-Expose-Headers; it must list explicit values.
- A Set-Cookie header in a CORS response does not set a cookie if Access-Control-Allow-Origin is the * wildcard instead of a real origin.
- CORS preflight requests must never include credentials, and cookies set in CORS responses still follow the browser's third-party cookie policy.
- When a server echoes one allowed origin from an allowlist instead of *, it should also send Vary: Origin so caches do not serve one origin's response to another.
- Access-Control-Expose-Headers lists extra response headers that JavaScript may read through Response.headers.
- Some browsers still refuse to follow a redirect after a preflighted CORS request, so an API that preflights should avoid redirects.

## How to apply it here
- Best option: serve the site and its API from the same origin (for example a /api path on the same Netlify site), so no CORS is needed at all.
- If cross-origin is required, keep an exact origin allowlist, answer OPTIONS with 204 and the allow headers, and add Vary: Origin.
- Never combine Access-Control-Allow-Origin: * with cookies or Authorization-based sessions.
