# Browser storage quotas and eviction for model weights

- Source: Storage quotas and eviction criteria — https://developer.mozilla.org/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria (accessed 2026-11-30)
- Publisher: Mozilla (MDN Web Docs)
- Licence: Creative Commons (MDN prose, per MDN's attribution page) · Copy in repo: link only

Why this matters for edge-ai-engineer: on-device model weights of one to several gigabytes live in browser storage, so the per-origin quota and the eviction rules decide whether a visitor has to download the model again.

## Key facts
- Browser storage quotas and eviction apply per origin (scheme, host and port), so every page and every agent on one site share a single storage budget.
- Origin storage covers Web Storage, IndexedDB, the Cache API and the Origin Private File System (OPFS), plus other per-origin data such as the WebAssembly code cache.
- Best-effort storage is the default mode: the browser may evict best-effort data without asking the user when space runs short.
- Persistent storage is requested with navigator.storage.persist(); persistent data is removed only when the user deletes it in browser settings.
- navigator.storage.persist() shows a permission popup in Firefox, while Safari, Chrome and Edge approve or deny it silently based on the user's history with the site.
- Chrome and other Chromium browsers let one origin use up to 60% of total disk size in both best-effort and persistent modes (about 600 GiB on a 1 TiB drive).
- Firefox best-effort storage is limited to the smaller of 10% of total disk or 10 GiB per site group; Firefox persistent origins may use up to 50% of disk, capped at 8 TiB.
- Safari from macOS 14 and iOS 17 gives each origin about 60% of total disk in browser apps and about 15% in apps that embed a WKWebView; earlier Safari versions started at a 1 GiB quota and then asked the user.
- Web Storage (localStorage and sessionStorage) is capped at about 5 MiB each per origin, so it is never a place for model weights.
- navigator.storage.estimate() returns an estimate of the origin's usage and quota, not exact figures; browsers may pad the size of cross-origin responses.
- Writing past the quota in IndexedDB, the Cache API or OPFS fails with QuotaExceededError, so storage writes should be wrapped in try/catch.
- Under storage pressure, browsers evict best-effort origins in least-recently-used (LRU) order; origins granted persistence are skipped.
- Safari proactive eviction deletes script-created data of an origin with no user click or tap in the last seven days of browser use, when tracking prevention is on.
- Browser eviction removes all of an origin's data at once, for example IndexedDB and Cache API together, never part of it.

## How to apply it here
- Before offering a multi-gigabyte model download, call navigator.storage.estimate() and warn when the free quota is smaller than the model's size plus a margin.
- After the first successful download, call navigator.storage.persist() and show the visitor whether it was granted; never promise the weights will stay cached.
- Catch QuotaExceededError during the download and offer the smaller model or a "delete downloaded models" button instead of a raw error.
- Private windows (Incognito, InPrivate) usually drop stored data at the end of the session, so expect a fresh download there.
