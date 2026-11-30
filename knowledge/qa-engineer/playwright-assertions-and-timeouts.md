# Playwright assertions: what retries, what does not, and the timeouts

- Source: Assertions — https://playwright.dev/docs/test-assertions (accessed 2026-11-30)
- Publisher: Playwright project (Microsoft)
- Licence: Apache-2.0 · Copy in repo: link only

Why this matters for qa-engineer: choosing a non-retrying assertion for content that loads asynchronously is a classic source of flaky end-to-end tests. This page lists which assertions wait and for how long.

## Key facts
- The default Playwright expect timeout for auto-retrying assertions is 5 seconds (5000 ms); change it globally with the expect setting in the test config or per assertion with a timeout option.
- Playwright web-first assertions such as toHaveText re-fetch the element and re-check until the condition holds or the timeout expires, so they must be awaited.
- Playwright auto-retrying locator assertions include toBeVisible, toBeHidden, toBeEnabled, toBeDisabled, toBeChecked, toBeFocused, toBeInViewport, toHaveText, toContainText, toHaveValue, toHaveCount and toHaveAttribute.
- Playwright also has auto-retrying accessibility assertions: toHaveAccessibleName, toHaveAccessibleDescription, toHaveRole and toMatchAriaSnapshot.
- Playwright page assertions toHaveTitle, toHaveURL and toHaveScreenshot retry, and expect(response).toBeOK() checks that a response has an OK status.
- Playwright generic matchers such as toBe, toEqual, toContain, toBeTruthy and toHaveLength check once and do not retry, so they can be flaky with asynchronous content.
- Playwright expect.soft records a failure without stopping the test; the test is still marked failed, and test.info().errors shows soft failures so far.
- A Playwright custom expect message is passed as the second argument, for example expect(locator, 'should be logged in'), and appears in reports for passes and failures.
- Playwright expect.poll turns a synchronous check into a polling one, with default intervals of 100, 250, 500 and 1000 ms and a default timeout of 5 seconds.
- Playwright expect.toPass retries a whole block until it passes, using the same default intervals, but its default timeout is 0 and it ignores the expect timeout, so set a timeout explicitly.
- Playwright expect.configure creates a preconfigured expect instance, for example with a longer timeout or with soft: true.
- Playwright expect.extend adds custom matchers that return pass and a message; mergeExpects combines matchers from several modules.
- Playwright's expect is not the standalone Jest expect library, so import expect from the Playwright test package.

## How to apply it here
- Replace patterns like expect(await locator.isVisible()).toBe(true) with await expect(locator).toBeVisible().
- When a step is slow by design, such as a mocked model "loading", raise the timeout on that one assertion instead of adding fixed sleeps.
- Use expect.poll for values read from storage or an API, and always give expect.toPass a timeout.
