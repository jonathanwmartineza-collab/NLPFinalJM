# Browser storage quotas and eviction on phones and desktops

- Source: Storage quotas and eviction criteria (MDN Web API guide) — https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria (accessed 2026-11-30)
- Publisher: Mozilla (MDN Web Docs)
- Licence: CC-BY-SA-2.5 (or any later version; code samples CC0), per MDN's attribution and licensing page · Copy in repo: link only

Why this matters for mobile-engineer: offline PWAs store app shells, data and sometimes large model files; how much the browser allows, and when it deletes it, decides whether offline really works on an iPhone or Android phone.

## Key facts
- Web Storage (localStorage and sessionStorage) is capped at 10 MiB in all browsers: up to 5 MiB of local storage and 5 MiB of session storage per origin, and exceeding it throws QuotaExceededError.
- IndexedDB, the Cache API and the Origin Private File System (OPFS) share a browser-managed quota per origin (scheme, host and port), so two paths on one domain share one quota.
- Browser storage is best-effort by default: the browser can evict it without asking when space runs low; navigator.storage.persist() requests persistent storage that only the user can clear.
- Firefox shows a permission prompt for navigator.storage.persist(), while Safari and Chromium browsers grant or deny it automatically based on the user's interaction with the site.
- Firefox best-effort storage is the smaller of 10% of total disk or 10 GiB per site group; persistent origins may use up to 50% of disk, capped at 8 TiB.
- Chrome and other Chromium browsers let each origin use up to 60% of total disk in both best-effort and persistent modes, and Chrome uses at most 80% of total disk across all origins.
- Safari on macOS 14 and iOS 17 or later lets each origin in a browser app use about 60% of total disk (80% across all origins); web apps saved to the Home Screen or Dock get the same browser-app quota.
- Apps embedding web content with WKWebView get about 15% of disk per origin (20% overall) on macOS 14 and iOS 17 or later, and cross-origin frames get about one tenth of their parent's quota.
- Earlier Safari versions gave each origin an initial 1 GiB and then asked the user before allowing more storage.
- Storage quotas are based on total disk size, not free space, and may vary slightly to resist fingerprinting; navigator.storage.estimate() returns estimated usage and quota, not exact values.
- Writing past the quota in IndexedDB, Cache or OPFS fails with QuotaExceededError, so wrap writes in try and catch and free space before storing more.
- Under storage pressure, browsers evict the least recently used non-persistent origin first, and an evicted origin loses all its data at once (IndexedDB and Cache together).
- Safari proactive eviction: with cross-site tracking prevention on, script-created data of an origin with no click or tap in the last seven days of browser use is deleted; server-set cookies are exempt.
- In private browsing modes such as Incognito and InPrivate, quotas may differ and stored data is usually deleted when the session ends.

## How to apply it here
- Ask for navigator.storage.persist() after the user shows intent (for example after installing or saving offline data), and show estimate() figures before a large download.
- Tell iPhone users that script-created data on a site they have not tapped in seven days of Safari use can be erased when tracking prevention is on, and design the app to re-download gracefully.
