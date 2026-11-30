# Automated accessibility checks in Playwright with axe

- Source: Accessibility testing — https://playwright.dev/docs/accessibility-testing (accessed 2026-11-30)
- Publisher: Playwright project (Microsoft)
- Licence: Apache-2.0 · Copy in repo: link only

Why this matters for qa-engineer: every page is scanned with axe in light and dark themes as part of the QA gate. This page says how to scope the scan to WCAG rules, handle known issues without hiding new ones, and what automation cannot catch.

## Key facts
- Playwright accessibility scans use the @axe-core/playwright package, which runs the axe engine inside Playwright tests.
- With @axe-core/playwright, create new AxeBuilder({ page }) and call analyze(); the results include a violations array, and a typical test expects violations to equal an empty array.
- AxeBuilder.analyze() scans the page in its current state, so open menus or dialogs with locators and wait for them before scanning hidden UI.
- AxeBuilder include(selector) limits an axe scan to one part of the page.
- By default axe also runs "best practice" rules not tied to a WCAG criterion; AxeBuilder withTags() restricts the scan to tagged rules such as wcag2a, wcag2aa, wcag21a and wcag21aa.
- The Playwright docs say automated accessibility testing catches only some common problems, such as missing or invalid properties, and cannot detect every type of WCAG violation.
- The Playwright docs recommend combining automated axe scans with manual assessment and inclusive user testing, naming Accessibility Insights for Web for manual WCAG 2.1 AA checks.
- AxeBuilder exclude(selector) skips an element and all its descendants for every rule, which is risky on components with many children.
- AxeBuilder disableRules([...]) turns off specific rules by the violation id, for example duplicate-id, which suits one rule with many known violations.
- To track known axe violations, snapshot a fingerprint of each violation's rule id and target selectors, not the whole violations array, whose HTML snippets change often.
- Full axe results include passes and "incomplete" items; attach them as JSON with testInfo.attach() so reports show what was checked.
- A shared Playwright fixture built with base.extend can provide a preconfigured makeAxeBuilder with common withTags() and exclude() settings for every test.

## How to apply it here
- Scan every route with WCAG A and AA tags in both light and dark colour schemes, plus key opened states such as dialogs.
- Never use exclude() to make a gate pass; if a known issue must be tolerated, use a fingerprint snapshot with a ticket.
- Report automated scans as partial evidence and record manual keyboard and screen-reader checks separately, or mark them NOT RUN.
