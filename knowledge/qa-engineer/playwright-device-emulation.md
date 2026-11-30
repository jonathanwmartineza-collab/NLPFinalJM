# Playwright emulation: phones, dark mode, reduced motion and offline

- Source: Emulation — https://playwright.dev/docs/emulation (accessed 2026-11-30)
- Publisher: Playwright project (Microsoft)
- Licence: Apache-2.0 · Copy in repo: link only

Why this matters for qa-engineer: "works on my laptop but not my phone" and light/dark checks are answered by emulating the device, viewport, touch and colour scheme in a test.

## Key facts
- Playwright ships a device registry, playwright.devices, with selected desktop, tablet and mobile profiles such as "Desktop Chrome" and "iPhone 13".
- A Playwright device descriptor sets the user agent, screen size, viewport, hasTouch and isMobile in one go.
- To test on a phone profile in Playwright, spread the device into a project's use block in playwright.config.ts, for example devices['iPhone 13'], or pass it to browser.newContext().
- When overriding the Playwright viewport in config, define viewport after spreading the device, because the device also sets a viewport; page.setViewportSize() changes one page.
- Playwright isMobile controls whether the meta viewport tag is respected and whether touch events are enabled, so a mobile-only bug may need isMobile and hasTouch, not just a narrow viewport.
- Playwright deviceScaleFactor emulates high-DPI screens alongside the viewport setting.
- Preconfigured Playwright devices assume a platform, so "Desktop Chrome" sends a Windows-style user agent; set userAgent to undefined to keep the host's.
- Playwright colorScheme accepts 'light', 'dark' or 'no-preference', and page.emulateMedia() can switch colour scheme or media type such as 'print' for one page.
- Playwright can also emulate reducedMotion ('reduce' or 'no-preference'), forcedColors ('active' or 'none') and contrast ('more' or 'no-preference').
- Playwright locale and timezoneId change only the browser; to change the test runner's own timezone use the Node.js TZ environment variable.
- Playwright permissions such as geolocation or notifications are granted in config or with context.grantPermissions(), and removed with context.clearPermissions().
- Playwright offline: true emulates a network outage, but it does not cut WebRTC media already flowing over an RTCPeerConnection.
- Playwright javaScriptEnabled: false simulates a visitor without JavaScript.
- Playwright test.use({...}) overrides emulation options for a whole test file or a test.describe block.

## How to apply it here
- Reproduce a phone-only bug with a device project (viewport plus isMobile plus hasTouch), then shrink to the smallest setting that still fails.
- Run key journeys in both colorScheme 'light' and 'dark' projects, and once with reducedMotion 'reduce'.
- Use offline: true to check the error message a visitor sees when the network drops mid-task.
