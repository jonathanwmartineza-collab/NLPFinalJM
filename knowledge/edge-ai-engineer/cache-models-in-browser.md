# Caching AI models in the browser

- Source: Cache models in the browser — https://developer.chrome.com/docs/ai/cache-models (accessed 2026-11-30)
- Publisher: Google (Chrome for Developers)
- Licence: CC BY 4.0 (content), Apache 2.0 (code samples) · Copy in repo: link only

Why this matters for edge-ai-engineer: a model file of a gigabyte or more should download once and then load from the device, and this guide compares the browser storage options for exactly that job.

## Key facts
- Chrome for Developers notes that an open LLM file such as gemma-2b-it-gpu-int4.bin is 1.35 GB, which the guide still calls very small for an LLM.
- The guide says apps should cache model data explicitly on the device instead of relying on the implicit HTTP cache, so later launches start faster.
- For HTTP caching of a model file, the guide recommends the header Cache-Control: public, max-age=31536000, immutable, with a versioned URL for every model release.
- Updating a cached model means publishing it under a new URL (cache busting), because each released model version should be treated as static.
- The Cache API is the guide's recommended client-side store for models, and the Chrome storage team recommends it for performance.
- The Cache API also works on the main thread and in a regular Web Worker; outside a service worker, store the model with Cache.put() using a synthetic URL key and a synthetic Response.
- The Origin Private File System (OPFS) is fast and writable but comparatively young, and data must be serialized before storing, so the guide rates it less convenient than the Cache API.
- IndexedDB has to serialize and deserialize data, so the guide calls it the worst place to store large models.
- Calling navigator.storage.persist() after caching asks the browser to keep the model; it resolves true when granted, but browsers may still decline.
- The Storage Buckets API can open a bucket with persisted: true and durability: 'strict' to mark model data as persisted.
- The fetch-in-chunks package downloads a large model in parallel chunks (maxParallelRequests defaults to 6) and reports progress through progressCallback(downloaded, total).
- Models stored on the client can be extracted with DevTools; encrypting them does not help because the key must reach the client, so a secret model must stay on a server.

## How to apply it here
- Keep a cache-first design: check the cache before any download and show a progress bar that names the model and its size while fetching.
- Prefer the Cache API backend for weights; switch to another backend only after measuring a real problem on a named device.
- Treat any open-weight model shipped to the browser as public: never put private prompts, keys or paid models in it.
- Request persistence after a successful download and offer a clear way to delete downloaded models.
