# PWA caching with the Cache Storage API

- Source: Caching (Learn PWA) — https://web.dev/learn/pwa/caching (accessed 2026-11-30)
- Publisher: Google (web.dev)
- Licence: CC-BY-4.0 (code samples Apache-2.0), stated on the page · Copy in repo: link only

Why this matters for mobile-engineer: "keep working offline" means deciding what to cache, when, and how to handle third-party files; this page states the Cache Storage API behaviour that offline PWAs rely on.

## Key facts
- The Cache Storage API is reached through the caches object; caches.open(name) creates or opens a named cache and returns a promise for it.
- In the Cache Storage API, cache.add() fetches and stores one response and cache.addAll() stores a list of requests as one transaction; if any resource fails, the cache is left unchanged.
- cache.put(request, response) updates a Cache Storage entry and cache.delete(request) removes one; entries keep the full response, headers and body included.
- The Cache Storage API cannot guess which assets an app needs, so every URL to precache must be listed explicitly.
- The Cache Storage API works in the window, in service workers and in other workers, and most of these contexts require HTTPS; web.dev lists support from Chrome 43, Edge 16, Firefox 41 and Safari 11.1.
- web.dev's list of what a PWA should cache: the start_url HTML, CSS and JavaScript needed for the main UI, UI images, web fonts, data such as JSON for a basic experience, and other key pages in multi-page apps.
- Not every PWA needs full offline support, but a PWA should show its own offline message from the service worker instead of the browser's error page.
- web.dev warns that PWAs published to the Google Play Store should never show a browser HTTP error page, or the listing may be penalised.
- Cache storage and eviction rules apply per origin, not per PWA, so prefix cache names when several PWAs share one origin.
- web.dev lists four moments to cache: at service worker install, after the first page load, when the user opens a section or route, and when the network is idle; caching everything at install wastes bandwidth and storage.
- Precaching in the service worker install event should pass the caches.open and addAll promise to event.waitUntil(), which keeps the worker alive until the promise settles.
- Cross-origin assets from a CDN are stored as opaque responses whose contents and headers cannot be read, and some browsers count an opaque response as about 7 MB of quota even for a 1 KB file.
- If any cross-origin response in add() or addAll() has a non-2xx status, the whole operation fails and every download in it is discarded.
- The Cache Storage API never updates or deletes entries when files change on the server; app code (or a library such as Workbox) must handle updates.

## How to apply it here
- Precache only the app shell and core data; cache other routes at runtime when the user visits them.
- Self-host critical third-party files to avoid opaque responses that inflate quota.
- Version cache names and remove old caches in your own code, because nothing expires on its own.
