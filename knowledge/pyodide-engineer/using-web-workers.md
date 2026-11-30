# Web Workers: messaging, termination, errors and CSP

- Source: Using Web Workers - Web APIs | MDN — https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Using_web_workers (accessed 2026-11-30)
- Publisher: Mozilla (MDN Web Docs)
- Licence: CC-BY-SA-2.5 · Copy in repo: link only

Why this matters for pyodide-engineer: Pyodide runs inside a dedicated Web Worker on this kind of site. How workers pass data, report errors, get killed and inherit (or do not inherit) Content Security Policy explains most worker bugs and the page's freeze-free behaviour.

## Key facts
- Web Workers run scripts in background threads so heavy work does not interfere with the user interface; MDN says this is their main use.
- A Web Worker cannot manipulate the DOM directly or use the parent page's objects; it must send a message so the main thread makes the change.
- Web Workers can use `fetch()`, `XMLHttpRequest`, `setTimeout()`, IndexedDB and WebSockets, but XMLHttpRequest's `responseXML` is always null inside a worker.
- A dedicated Web Worker is reachable only from the script that created it; a SharedWorker can be used by several same-origin scripts through a port.
- MDN notes that bundlers such as Vite, webpack and Parcel recommend creating workers with `new Worker(new URL("worker.js", import.meta.url))`, so the path resolves relative to the current script.
- Data sent with `postMessage()` between a page and a Web Worker is copied by the structured clone algorithm, not shared; each side gets its own duplicate.
- The structured clone algorithm used for Web Worker messages accepts everything JSON does plus a few extras, such as circular references.
- Transferable objects such as an ArrayBuffer move to a Web Worker with zero copy when listed in the transfer argument, and the sender's original becomes unusable.
- `worker.terminate()` called from the main thread kills the Web Worker thread immediately.
- A runtime error in a Web Worker fires an `error` event (ErrorEvent) with `message`, `filename` and `lineno`; the event does not bubble and is cancelable.
- In classic Web Workers, `importScripts()` loads scripts synchronously in the order given and throws `NETWORK_ERROR` if a script cannot load.
- MDN says a Web Worker generally is not governed by the CSP of the document that created it; the worker's CSP comes from the Content-Security-Policy header on the worker script's own response.
- The exception: a Web Worker loaded from a `data:` or `blob:` URL inherits the CSP of the document or worker that created it.
- Worker threads can be debugged like the main thread; Chrome lists them at `chrome://inspect/`, Edge at `edge://inspect/` and Firefox under `about:debugging`.

## How to apply it here
- A meta-tag CSP in the page does not automatically restrict a same-origin worker script; if the worker needs its own policy, send it as a response header for the worker file.
- Post only plain data (strings, JSON) between the worker and page; Python proxies cannot be structured-cloned.
- Use `terminate()` plus a fresh worker as the reliable way out of a stuck analysis, and surface `error` events as friendly text.
