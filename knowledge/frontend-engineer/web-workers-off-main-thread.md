# Web Workers: moving heavy work off the main thread

- Source: Using Web Workers (MDN Web API guide) — https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Using_web_workers (accessed 2026-11-30)
- Publisher: Mozilla (MDN Web Docs)
- Licence: CC-BY-SA-2.5 (or any later version; code samples CC0), per MDN's attribution and licensing page · Copy in repo: link only

Why this matters for frontend-engineer: in-browser models and Python runtimes must run in workers to keep typing and scrolling smooth; this page holds the rules for messaging, data transfer, errors and CSP in workers.

## Key facts
- Web Workers run scripts in background threads so heavy tasks do not block the user interface; a worker's global scope is separate from window, so code inside a worker uses self.
- A dedicated worker is used by the single script that created it (DedicatedWorkerGlobalScope), while a shared worker can be reached from several windows, iframes or workers (SharedWorkerGlobalScope).
- MDN notes that webpack, Vite and Parcel recommend creating workers with new Worker(new URL("worker.js", import.meta.url)) so the path resolves relative to the current module.
- Web Worker messages are sent with postMessage and received in the message event's data property; the data is copied with the structured clone algorithm, so page and worker each hold a separate duplicate.
- Transferable objects such as an ArrayBuffer listed in postMessage's second argument move to the worker with a zero-copy operation, and the sender's copy becomes unusable.
- SharedArrayBuffer lets threads use the same memory at once, but MDN flags significant determinism, security and performance concerns.
- Web Workers cannot touch the DOM or affect the parent page directly; results must be posted back to the main thread as messages.
- Web Workers can use fetch, XMLHttpRequest (responseXML is always null), WebSockets, IndexedDB, setTimeout and setInterval, and can spawn sub-workers hosted on the same origin as the parent page.
- Calling worker.terminate() from the main thread kills the worker immediately.
- A runtime error in a Web Worker fires an ErrorEvent at the worker's onerror handler with message, filename and lineno; the event does not bubble and is cancelable.
- Web Workers are generally not governed by the creating document's Content-Security-Policy; a worker's CSP comes from the response header sent with the worker script itself.
- A Web Worker created from a data: or blob: URL inherits the Content-Security-Policy of the document or worker that created it.
- importScripts() in a worker loads scripts synchronously in the order given and throws NETWORK_ERROR if one fails to load.
- Chrome and Firefox devtools list worker scripts with the main thread so breakpoints and logpoints can be set in them.

## How to apply it here
- Keep model inference, parsing and large computations in a module worker and post only small results back; transfer large buffers instead of copying them.
- Always handle the worker error event and show an error state in the UI; a silent worker failure looks like an endless spinner.
- Serve worker scripts with their own CSP header, since the page's CSP does not cover them.
