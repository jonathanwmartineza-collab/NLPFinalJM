# SharedArrayBuffer and cross-origin isolation

- Source: SharedArrayBuffer - JavaScript | MDN — https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer (accessed 2026-11-30)
- Publisher: Mozilla (MDN Web Docs)
- Licence: CC-BY-SA-2.5 · Copy in repo: link only

Why this matters for pyodide-engineer: Pyodide's Stop button (interrupt buffer), streaming requests and synchronous stdin all depend on shared memory. MDN explains exactly when the browser allows SharedArrayBuffer, which decides whether those features are possible on a static site.

## Key facts
- A SharedArrayBuffer is a raw binary buffer like ArrayBuffer, but its views can point at memory shared between the main thread and workers.
- A SharedArrayBuffer is not a Transferable object, unlike an ArrayBuffer; posting it to a worker shares the same data block instead of moving it.
- When a SharedArrayBuffer is sent with `postMessage`, the receiver gets a new SharedArrayBuffer object that refers to the same underlying data block, so writes in one agent eventually appear in the other.
- Changes to SharedArrayBuffer memory can take time to propagate between threads; MDN says Atomics operations are needed to synchronise.
- Shared memory and high-resolution timers were effectively disabled in browsers at the start of 2018 because of Spectre, and a secure way to re-enable them was standardised in 2020.
- To use SharedArrayBuffer, a document must be a secure context and cross-origin isolated; check with `crossOriginIsolated` on Window or WorkerGlobalScope.
- Without the cross-origin isolation headers, the global `SharedArrayBuffer` constructor is hidden and `postMessage()` throws for SharedArrayBuffer objects.
- The `Atomics` object is always available, even when a page is not cross-origin isolated.
- A `WebAssembly.Memory` created with `shared: true` is backed by a SharedArrayBuffer, so sharing it between workers has the same cross-origin isolation requirements.
- A SharedArrayBuffer can be made growable with the `maxByteLength` constructor option and grown with `grow()`; new bytes are zero, and for security it can never shrink.
- MDN lists SharedArrayBuffer support from Chrome 68, Firefox 79, Safari 15.2, Edge 79 and Node.js 8.10; Android WebView has no support.
- The related headers MDN links for cross-origin isolation are Cross-Origin-Opener-Policy (COOP) and Cross-Origin-Embedder-Policy (COEP).

## How to apply it here
- Before promising a Stop button, check `self.crossOriginIsolated` in the worker; if it is false, fall back to capping input and terminating the worker.
- Turning on COOP/COEP affects every cross-origin resource on the page (CDN scripts, model files), so test the whole site, not only the NLP box.
- Detect the feature at runtime and branch, as MDN's example does, rather than assuming shared memory exists.
