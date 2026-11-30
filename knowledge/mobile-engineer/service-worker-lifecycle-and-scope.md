# Service workers: scope, lifecycle and updates

- Source: Service workers (Learn PWA) — https://web.dev/learn/pwa/service-workers (accessed 2026-11-30)
- Publisher: Google (web.dev)
- Licence: CC-BY-4.0 (code samples Apache-2.0), stated on the page · Copy in repo: link only

Why this matters for mobile-engineer: offline support and installable PWAs depend on the service worker, and most "my update never shows up" or "offline does not work on first visit" bugs come from its scope and lifecycle rules.

## Key facts
- A service worker acts as a network proxy between a PWA and its servers; for requests in its scope it can answer from the Cache Storage API, go to the network, or build a response locally, even offline.
- web.dev advises treating the service worker as optional for core features, because not all browsers support it and it may be unavailable on the first load or while waiting to activate.
- A service worker's scope is set by the folder holding its file: a worker at /my-pwa/sw.js controls /my-pwa/ and everything below it, and only one service worker is allowed per scope.
- web.dev recommends placing the service worker file as close to the app root as possible, not in a JavaScript subfolder and not on a CDN.
- A service worker is registered with navigator.serviceWorker.register() after checking 'serviceWorker' in navigator; on the very first visit requests go straight to the server because the worker does not yet control the page.
- A PWA has one service worker, but that worker can load other files with importScripts (all browsers) or ES module imports (some modern browsers).
- The service worker install event fires once, silently and without asking the user, even when the PWA is not installed; the activate event fires when the worker is ready to control its clients.
- By default an activated service worker does not control the page that registered it until the next navigation, reload or reopening of the PWA.
- A service worker update happens only when the server's file is byte-different; keep the same filename, because renaming it, even with a hash, means the browser never fetches the new version.
- A newly installed service worker waits until the old one controls no clients; a refresh is not enough, so the user must close or leave every tab and window using the old worker.
- The browser starts a service worker on a request in scope or an event such as push or periodic background sync, and stops it after a few seconds idle or after running too long; timings vary by browser.
- Service worker in-memory state may not survive between runs, so data that must persist belongs in IndexedDB or other persistent storage.
- A service worker file does nothing by default; it caches and serves nothing until that code is written.
- To check registration, use DevTools Application then Service Workers in Chromium and Firefox, or Develop then Service Workers in Safari.

## How to apply it here
- Serve the service worker from the site root with a fixed filename, and tell users how a new version takes effect (close all tabs, or an in-app "reload to update" prompt).
- Never promise offline on the first visit; offline starts after the worker has installed and controls the page.
