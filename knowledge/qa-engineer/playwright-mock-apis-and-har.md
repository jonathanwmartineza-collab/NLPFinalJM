# Playwright network mocking: route.fetch, HAR replay and WebSockets

- Source: Mock APIs — https://playwright.dev/docs/mock (accessed 2026-11-30)
- Publisher: Playwright project (Microsoft)
- Licence: Apache-2.0 · Copy in repo: link only

Why this matters for qa-engineer: end-to-end tests must not depend on live third-party services. Beyond simple route.fulfill stubs, this page covers patching real responses, replaying recorded traffic and mocking WebSockets.

## Key facts
- Playwright can mock and modify HTTP and HTTPS traffic, including XHR and fetch requests, from inside a test.
- Playwright page.route(pattern, handler) intercepts matching requests, and calling route.fulfill({ json }) in the handler returns custom data so the real API is never called.
- Playwright route URLs are glob patterns, for example a pattern ending in /api/v1/fruits that matches that path on any host.
- Playwright route.fetch() sends the real request, so a test can read the real JSON, change it, and pass it back with route.fulfill({ response, json }).
- A HAR (HTTP Archive) file records request and response headers, cookies, content and timings, and Playwright can serve responses from it.
- The Playwright HAR workflow is to record a HAR file, commit it alongside the tests, and route requests from it on later runs.
- Playwright page.routeFromHAR() and browserContext.routeFromHAR() take a HAR path; the url option limits which requests are served from the HAR.
- Playwright routeFromHAR with update: true creates or refreshes the HAR from the real network; set update to false or remove it to replay.
- When Playwright replays a HAR, the URL and HTTP method must match exactly, and for POST requests the payload must match too; the entry with the most matching headers wins.
- Playwright HAR files can also be recorded with the recordHar option of browser.newContext() or with npx playwright open --save-har and --save-har-glob.
- A recorded Playwright HAR file can be edited by hand to change payloads before committing it.
- Playwright page.routeWebSocket(url, handler) intercepts a WebSocket; the handler can reply with ws.send for a full mock or call ws.connectToServer() to pass messages through and rewrite them.

## How to apply it here
- Stub every external call in end-to-end tests; for a site whose AI runs in the browser, mock the engine or its model download rather than fetching real weights.
- Use route.fetch plus a patch to test edge cases such as an empty list or an error field without a fake server.
- Commit HAR files with the tests and re-record them deliberately, never silently on every run.
