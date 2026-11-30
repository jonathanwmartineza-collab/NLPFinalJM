# Browser storage quotas and eviction (IndexedDB, Cache API, OPFS)

- Source: MDN Web Docs: Storage quotas and eviction criteria — https://developer.mozilla.org/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria (accessed 2026-11-30)
- Publisher: Mozilla (MDN Web Docs)
- Licence: CC BY-SA 2.5 (MDN prose content) · Copy in repo: link only

Why this matters for data-engineer: offline drafts and local caches live in IndexedDB, which the browser can evict. Knowing the quotas and eviction rules decides what may live only in the browser and what needs a server copy.

## Key facts
- Browser storage quotas are managed per origin (scheme, hostname and port), so two paths on the same site share one quota.
- IndexedDB, the Cache API and the Origin Private File System (OPFS) all count toward the same browser-managed storage quota for an origin.
- Web Storage (localStorage and sessionStorage) has its own small limit; MDN says browsers can store up to 5 MiB of local storage and 5 MiB of session storage per origin.
- Writing past an origin's storage quota throws a QuotaExceededError, so IndexedDB, Cache and localStorage writes should be wrapped in try...catch.
- Browser storage is best-effort by default: the browser may evict it without asking; navigator.storage.persist() requests persistent storage, which is evicted only if the user clears it.
- Firefox shows a permission prompt for navigator.storage.persist(), while Chrome, Edge and Safari grant or deny persistent storage automatically based on how the user has interacted with the site.
- navigator.storage.estimate() returns an estimate of the origin's current usage and quota in bytes.
- Firefox best-effort storage quota is the smaller of 10% of total disk size or 10 GiB shared by all origins of the same site; Firefox persistent storage can use up to 50% of disk, capped at 8 TiB.
- Chrome and other Chromium browsers let one origin use up to 60% of total disk size in both best-effort and persistent modes.
- Safari (macOS 14 and iOS 17 onward) gives browser apps about 60% of total disk per origin and apps embedding web content about 15%; earlier Safari versions started at 1 GiB and then asked the user.
- Under storage pressure browsers evict non-persistent origins in least-recently-used (LRU) order, and eviction deletes all of an origin's data at once.
- Safari with cross-site tracking prevention deletes all script-created storage of an origin that had no user interaction in the last seven days of browser use; server-set cookies are exempt.
- Private browsing windows may use different storage quotas, and their data is usually deleted when the private session ends.

## How to apply it here
- Treat IndexedDB as a cache or offline buffer and sync anything important to a server store; Safari's seven-day rule can wipe it.
- Call navigator.storage.persist() for offline-first apps that hold user drafts, and handle QuotaExceededError with a clear message.
- Keep localStorage for small preferences only, never for datasets.
