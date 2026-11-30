# HTTP caching with Cache-Control, ETag and versioned URLs

- Source: Prevent unnecessary network requests with the HTTP Cache — https://web.dev/articles/http-cache (accessed 2026-11-30)
- Publisher: Google (web.dev)
- Licence: CC-BY-4.0 (code samples Apache-2.0), stated in the page footer · Copy in repo: link only

Why this matters for performance-seo-engineer: repeat visits should not download the same JavaScript, CSS and images again. The caching rules here decide which files a returning visitor gets instantly and which are checked for updates.

## Key facts
- The Cache-Control header is how a server tells the browser and intermediate caches (such as a CDN) how long and by whom a response may be cached.
- Cache-Control max-age=N sets how many seconds a response stays fresh; web.dev uses 31536000 seconds (one year) for versioned assets.
- Cache-Control no-cache does not forbid caching: the browser must revalidate with the server before reusing the cached copy.
- Cache-Control no-store forbids the browser and any intermediate cache from storing the response at all.
- Cache-Control private lets the browser cache a response but not intermediate caches such as CDNs; Cache-Control public lets any cache store it.
- The Cache-Control immutable directive can be added to versioned URLs, though web.dev notes some browsers ignore it.
- Cache-Control directives are comma-separated, for example "private, max-age=600" caches in the browser only, for 10 minutes.
- An ETag is a server-made token, usually a content hash; the browser sends it back in If-None-Match, and if it still matches the server replies 304 Not Modified with no body.
- Last-Modified with If-Modified-Since is a time-based alternative to ETag; web.dev recommends ETag because it is more accurate.
- Versioned (fingerprinted) URLs put a hash or version in the file name, such as style.x234dff.css, so the file can be cached for a year and changed content simply gets a new URL.
- Unversioned URLs such as HTML pages cannot avoid the network through HTTP caching alone; use no-cache (or private or no-store) plus ETag or Last-Modified so revalidation is cheap.
- With no Cache-Control header, browsers do not disable caching but guess freshness heuristically, which web.dev advises against relying on.
- Keeping URLs consistent avoids storing the same content twice, and splitting rarely-changing library code from frequently-changing app code lets each get its own cache lifetime.
- The stale-while-revalidate directive is an option when serving slightly stale content while updating in the background is acceptable.

## How to apply it here
- For a Vite build, hashed files under the assets folder can take "public, max-age=31536000, immutable", while index.html should revalidate on every visit.
- Set caching headers in the host's header configuration (for Netlify, the _headers file or netlify.toml) and confirm them in the browser's Network panel.
- Never give a long max-age to an unversioned URL, or returning visitors may see an old version until the cache expires.
