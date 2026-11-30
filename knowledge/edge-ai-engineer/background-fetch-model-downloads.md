# Background Fetch for large model downloads

- Source: Download AI models with the Background Fetch API — https://web.dev/articles/background-fetch-ai (accessed 2026-11-30)
- Publisher: Google (web.dev)
- Licence: CC BY 4.0 (content), Apache 2.0 (code samples) · Copy in repo: link only

Why this matters for edge-ai-engineer: a model download of a gigabyte can fail when the tab closes or the network drops, and Background Fetch is the browser feature built to make such downloads survive.

## Key facts
- The Background Fetch API lets a browser download large files such as AI models in the background, so a download survives a lost connection or a closed tab.
- Background Fetch is supported in Chrome from version 74 and Edge from version 79, and is not supported in Firefox or Safari, so it can only be a progressive enhancement.
- Background Fetch needs a registered service worker; the download starts with registration.backgroundFetch.fetch(id, urls, options).
- Background Fetch options include title, icons and downloadTotal, the expected size in bytes, which web.dev reads from the Content-Length header of a HEAD request.
- During a Background Fetch, the browser itself shows progress and a cancel option to the user, and can pause the download while offline and resume after reconnecting.
- A BackgroundFetchRegistration fires progress events with downloaded and downloadTotal, and exposes failureReason and result.
- The service worker's backgroundfetchsuccess event receives the finished responses, which web.dev stores in the Cache API before notifying open pages with postMessage().
- event.updateUI() changes the browser's download title on success, and bgFetch.abort() lets the user cancel a Background Fetch.
- Before starting a Background Fetch, web.dev checks the Cache API for an existing copy and calls backgroundFetch.get(id) to avoid a duplicate download.
- When BackgroundFetchManager is missing, web.dev falls back to an ordinary fetch() download.
- The web.dev example downloads a Gemma 2B model file of about 1.26 GB and advises using the smallest model that does the job and downloading it only once.
- web.dev advises loading a model only when the app needs it or the user is clearly engaged.

## How to apply it here
- Keep the normal in-page download with a progress bar as the default; treat Background Fetch as an optional extra for Chromium browsers.
- Always check the cache first so a returning visitor never downloads the same model twice.
- Start any multi-gigabyte download only after a click that names the model and its size.
