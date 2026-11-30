# OffscreenCanvas: rendering off the main thread

- Source: OffscreenCanvas - Web APIs | MDN — https://developer.mozilla.org/en-US/docs/Web/API/OffscreenCanvas (accessed 2026-11-30)
- Publisher: Mozilla (MDN Web Docs)
- Licence: CC-BY-SA-2.5 (prose; code samples CC0-1.0) · Copy in repo: link only

Why this matters for creative-technologist: heavy canvas drawing on the main thread competes with input handling and page responsiveness; OffscreenCanvas lets a game or generative piece render inside a worker instead.

## Key facts
- OffscreenCanvas is an interface that gives a canvas which can be rendered off screen, so canvas drawing no longer depends entirely on the DOM.
- OffscreenCanvas is available inside Web Workers, so canvas rendering work can run on a separate thread and keep heavy computation off the main thread.
- OffscreenCanvas has been Baseline "widely available" since March 2023; MDN lists Chrome 69, Firefox 105 and Safari 16.4 (desktop and iOS) as the first fully supporting versions.
- OffscreenCanvas is a transferable object, so it can be handed to a worker with postMessage by listing it in the transfer list rather than copying it.
- HTMLCanvasElement.transferControlToOffscreen() turns a visible canvas element into an OffscreenCanvas whose frames still appear on the page; the result is usually posted to a worker that then calls getContext on it.
- OffscreenCanvas.getContext() returns a drawing context, or null if the context type is unsupported or the OffscreenCanvas was already set to a different context mode.
- requestAnimationFrame() can be called inside a worker that holds an OffscreenCanvas, so a full animation loop can live in the worker.
- OffscreenCanvas.transferToImageBitmap() captures the most recently rendered frame as an ImageBitmap, which can be shown in a visible canvas without making a transfer copy.
- The "bitmaprenderer" context (ImageBitmapRenderingContext) only replaces a visible canvas's contents with a given ImageBitmap via transferFromImageBitmap(), which also transfers ownership of that bitmap to the canvas.
- One OffscreenCanvas may push frames into any number of ImageBitmapRenderingContext targets, which suits rendering several views from one context.
- OffscreenCanvas.convertToBlob() produces a Blob of the canvas image; MDN's compatibility data shows Safari does not support the "image/webp" type option for convertToBlob.
- OffscreenCanvas supports the 2d, bitmaprenderer, webgl and webgl2 contexts across major browsers; the webgl and webgl2 contexts on OffscreenCanvas arrived in Safari 17, later than the 2d context.
- OffscreenCanvas fires contextlost and contextrestored events for a 2D context, but MDN lists no Safari support for those two events.

## How to apply it here
- For an endless-runner or particle piece that stutters on phones, move the render loop into a worker with transferControlToOffscreen() and send only input events to the worker.
- Feature-detect OffscreenCanvas and transferControlToOffscreen before using them, and keep a main-thread fallback path for older browsers.
- Use transferToImageBitmap with a bitmaprenderer canvas when one render context must feed several on-page previews.
- For exports (a "save artwork" button), use convertToBlob with PNG, since WebP output is not available in Safari.
