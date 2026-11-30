# Knowledge index: qa-engineer

Read this index first, then the notes that fit the task. Name the notes you used in your answer.

## Quick reference
- Risk-based: test core flows and failure paths first.
- Mock the model in tests; use preinstalled Chrome; save screenshots.
- Evidence or it didn't happen; NOT RUN is never a pass.
- NLP final: run pytest and Vitest, the nlp-eval acceptance checks and the gates; live-box rows without a browser are NOT RUN.

## Notes
- [Playwright best practices for this site's end-to-end tests](playwright-best-practices.md): writing or debugging end-to-end specs in tests/e2e
- [Vitest mocking for unit tests](vitest-mocking.md): mocking the model, network, env or clock in unit tests
- [pytest fixtures for the NLP build and NLTK tests](pytest-fixtures.md): structuring the Python NLP tests with fixtures and parametrised cases
- [Automated accessibility checks in Playwright with axe](playwright-accessibility-testing.md): Automated axe accessibility scans in Playwright and their limits.
- [Playwright assertions: what retries, what does not, and the timeouts](playwright-assertions-and-timeouts.md): Which Playwright assertions retry, default timeouts, poll and toPass.
- [Playwright emulation: phones, dark mode, reduced motion and offline](playwright-device-emulation.md): Testing phone-only bugs, viewports, dark mode or offline in Playwright.
- [Playwright locators: finding elements the way users do](playwright-locators.md): Choosing robust Playwright locators and fixing strict-mode errors.
- [Playwright network mocking: route.fetch, HAR replay and WebSockets](playwright-mock-apis-and-har.md): Mocking network calls, HAR replay or WebSockets in end-to-end tests.
- [Playwright retries: how failures, flaky tests and serial groups behave](playwright-retries-and-flaky.md): How Playwright retries work and how it labels flaky tests.
- [Visual regression tests with Playwright screenshots](playwright-visual-comparisons.md): Screenshot-based visual regression tests and baselines.
- [Flaky tests: causes and remedies (pytest guidance)](pytest-flaky-tests.md): Diagnosing and quarantining flaky tests (causes and tools).
- [Parametrised tests in pytest](pytest-parametrize.md): Writing table-driven edge-case tests with pytest parametrize.
- [Code coverage with Vitest (v8 and istanbul)](vitest-coverage.md): Measuring unit-test coverage with Vitest v8 or istanbul.
- [Testing and evidence](../_shared/testing-and-evidence.md)
- [WCAG 2.2 AA essentials](../_shared/wcag-22-essentials.md)
- [NLP final architecture](../_shared/nlp-final-architecture.md)
- [This website: how to use the experts and where their answers come from](../_shared/this-site-how-answers-work.md): grounded answers, sources, getting started, troubleshooting.
- [This website: privacy note](../_shared/this-site-privacy.md): what stays on the device, what the site stores, the model download.
- [This website: the NLP Lab](../_shared/this-site-nlp-lab.md): what NLTK and spaCy do here and where each runs.
- [This website: the on-device AI models](../_shared/this-site-models.md): Quality and Lite tiers, sizes, licences.

Maintained by the knowledge-curator (source-notes skill). Last reviewed 2026-11-30.
