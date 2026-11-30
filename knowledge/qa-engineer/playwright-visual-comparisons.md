# Visual regression tests with Playwright screenshots

- Source: Visual comparisons — https://playwright.dev/docs/test-snapshots (accessed 2026-11-30)
- Publisher: Playwright project (Microsoft)
- Licence: Apache-2.0 · Copy in repo: link only

Why this matters for qa-engineer: responsive, theme and regression checks often rely on screenshot comparisons. These tests are only trustworthy when baselines, tolerances and the rendering environment are controlled.

## Key facts
- Playwright visual comparison uses await expect(page).toHaveScreenshot(), which compares a new screenshot with a stored reference image.
- On the first Playwright toHaveScreenshot run there is no baseline, so the test reports the snapshot missing and writes one, after taking screenshots until two consecutive captures match.
- Playwright stores screenshot baselines in a folder named after the test file, such as example.spec.ts-snapshots, and the folder is meant to be committed and reviewed.
- A default Playwright screenshot name includes the test name, the browser or project name and the platform, for example a name ending in chromium-darwin.png.
- Playwright snapshot file paths can be customised with the snapshotPathTemplate config option.
- Playwright screenshots are PNG by default; a .webp name or type: 'webp' in config stores lossless WebP instead.
- Run npx playwright test --update-snapshots to replace Playwright reference screenshots after an intentional visual change.
- Playwright screenshot rendering can vary with operating system and version, settings, hardware, power source and headless mode, so baselines must be generated in the same environment that runs the tests.
- Playwright toHaveScreenshot uses the pixelmatch library; threshold is the per-pixel colour tolerance from 0 (strict) to 1 (lax), with a default of 0.2.
- Playwright maxDiffPixels sets how many differing pixels are allowed; it is unset by default and can be set per assertion or in config under expect.toHaveScreenshot.
- The Playwright stylePath option applies a stylesheet during capture to hide volatile elements such as iframes, improving screenshot determinism.
- A hover state present at capture time appears in a Playwright screenshot, so move the mouse to a neutral spot first, for example page.mouse.move(-1, -1).
- Playwright expect(value).toMatchSnapshot(name) compares text or binary data, not only images, against a stored snapshot.

## How to apply it here
- Pin the browser and operating system for visual tests, and regenerate baselines only on that same setup.
- Hide clocks, animations and model-generated text with stylePath or mocks before capturing.
- Review updated baseline images in the diff like code; never bulk-update to make a red run green.
