# Web Workers: messaging, transfer, errors and CSP

- Source: Using Web Workers — https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Using_web_workers (accessed 2026-11-30)
- Publisher: Mozilla (MDN Web Docs)
- Licence: Creative Commons (MDN prose, per MDN's attribution page) · Copy in repo: link only

Why this matters for edge-ai-engineer: the on-device model runs in a Web Worker so the page stays responsive, and this guide gives the rules for talking to, stopping and debugging that worker.

## Key facts
- A Web Worker runs a script on a background thread so long work does not block the page UI; inside a worker the global object is self, not window.
- A Web Worker cannot touch the DOM or the parent page's objects; it must post a message and let the main script update the page.
- A dedicated worker belongs to the one script that created it, while a SharedWorker can be used by several windows, iframes or workers of exactly the same origin.
- Data sent with postMessage() is copied, not shared: browsers serialize it with the structured clone algorithm, which also handles Date objects and circular references.
- Transferable objects such as an ArrayBuffer move to a worker with a zero-copy transfer, listed in postMessage's second argument; the sender's copy becomes unusable.
- worker.terminate() kills the worker thread immediately, which makes it a hard stop rather than a polite cancel.
- A runtime error inside a worker fires the worker's onerror handler with an ErrorEvent carrying message, filename and lineno; calling preventDefault() suppresses the default action.
- With Vite, webpack or Parcel, create a worker with new Worker(new URL("worker.js", import.meta.url)) so the bundler can find and optimize the worker file.
- Worker scripts and subworkers must come from the same origin as the parent page; importScripts() is the one call that may load cross-origin scripts.
- Workers are not governed by the page's Content-Security-Policy; a worker gets its own CSP from the header sent with the worker script, except blob: and data: workers, which inherit the creator's CSP.
- Workers can use fetch(), IndexedDB, WebSockets and timers, which is why a model can be downloaded and cached from inside the worker.
- Worker threads can be debugged from chrome://inspect, edge://inspect or Firefox's about:debugging page.

## How to apply it here
- Keep one model worker per tab and route all chat requests through it; the page only renders streamed text.
- Use a soft stop (the engine's interrupt) for the Stop button and keep terminate() for unrecoverable states, then recreate the worker.
- Send the worker script with its own CSP header if the site sets a strict CSP.
- Handle the worker's error event and show a short visitor message instead of a frozen chat.
