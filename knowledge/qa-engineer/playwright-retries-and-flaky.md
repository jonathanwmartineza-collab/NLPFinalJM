# Playwright retries: how failures, flaky tests and serial groups behave

- Source: Retries — https://playwright.dev/docs/test-retries (accessed 2026-11-30)
- Publisher: Playwright project (Microsoft)
- Licence: Apache-2.0 · Copy in repo: link only

Why this matters for qa-engineer: the agent treats a flaky test as a defect and never hides it with retries. Knowing exactly what Playwright does on failure and how it labels a "flaky" result is how flakiness gets found and reported honestly.

## Key facts
- Playwright Test runs tests in worker processes, independent OS processes with identical environments, and each worker starts its own browser.
- When any Playwright test fails, the runner discards the whole worker and its browser and starts a new worker, continuing from the next test.
- After a Playwright failure, the beforeAll hook runs again in the new worker, so beforeAll code must be safe to run more than once.
- Playwright retries default to 0, so a failing test is not retried unless retries are configured.
- Playwright retries can be enabled with the CLI flag --retries=3 or with retries: 3 in playwright.config.ts.
- With Playwright retries on, the new worker first retries the failed test and then carries on with the remaining tests.
- Playwright reports a test as "passed" if it passed first time, "flaky" if it failed first and passed on a retry, and "failed" if it failed first and on every retry.
- Tests, hooks and fixtures can read testInfo.retry to know they are running as a retry, for example to clear a server cache before trying again.
- Playwright test.describe.configure({ retries: 2 }) sets retries for one describe block or file instead of the whole project.
- Playwright serial mode, via test.describe.serial() or mode: 'serial', runs dependent tests in order and skips the rest of the group after a failure.
- With retries on, a Playwright serial group is retried as a whole, so beforeAll and earlier passing tests run again.
- Playwright creates an isolated Page for each test by default; sharing one page needs browser.newPage() in beforeAll and closing it in afterAll, usually with serial mode.
- The Playwright docs recommend isolated tests over serial groups because isolated tests can be run and retried independently.

## How to apply it here
- Treat any "flaky" result in the report as a failure to investigate: log it, quarantine it with a reason and an owner, and do not count it as a pass.
- If retries are used on CI to collect traces, keep the flaky count visible in the gate evidence.
- Prefer isolated tests; reserve serial mode for genuinely ordered journeys and document why.
