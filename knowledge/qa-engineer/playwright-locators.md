# Playwright locators: finding elements the way users do

- Source: Locators — https://playwright.dev/docs/locators (accessed 2026-11-30)
- Publisher: Playwright project (Microsoft)
- Licence: Apache-2.0 · Copy in repo: link only

Why this matters for qa-engineer: brittle selectors are the top cause of end-to-end tests that break after harmless markup changes. These rules decide which locator to write and how to narrow it. Node.js "stable" docs; no release number on the page.

## Key facts
- A Playwright locator is re-resolved every time it is used for an action, so if a re-render replaces the element, the new element is used automatically.
- Playwright lists seven built-in locators: getByRole, getByText, getByLabel, getByPlaceholder, getByAltText, getByTitle and getByTestId.
- Playwright recommends getByRole first, with the accessible name, because it matches how users and assistive technology perceive the page and follows W3C ARIA roles.
- Playwright getByLabel targets form controls by their label text, getByPlaceholder is for fields without labels, and getByAltText targets images by alt text.
- Playwright getByTestId targets the data-testid attribute; it survives text and role changes but is not user-facing, so use it only when role or text cannot identify the element.
- The Playwright test-id attribute can be changed in playwright.config.ts with the use option testIdAttribute, or with selectors.setTestIdAttribute().
- Playwright text matching always normalises whitespace, even with the exact: true option, collapsing repeated spaces and trimming ends.
- Playwright locators are strict: an action on a locator that matches more than one element throws an error, while multi-element calls such as count() are allowed.
- Playwright says first(), last() and nth() are not recommended, because a page change can silently make the test act on a different element.
- Playwright filter options are hasText, hasNotText, has and hasNot; the inner locator in has is resolved relative to the outer match, not the whole page.
- Playwright locator.and() matches elements meeting both locators, and locator.or() matches either one, which can trigger a strict-mode error if both match.
- Playwright CSS and XPath locators are tied to DOM structure and break when it changes; the docs advise them only when absolutely necessary.
- Playwright locators pierce open Shadow DOM by default, but XPath does not pierce shadow roots and closed shadow roots are not supported.
- Playwright toHaveCount(n) asserts how many items match, and toHaveText with an array asserts the text of every list item in order.

## How to apply it here
- Write getByRole with a name for buttons, links and headings; if no good role exists, fix the markup's accessibility before adding a test id.
- Treat a strict-mode error as a signal that the locator, or the page, is ambiguous; narrow it with filter or chaining rather than nth().
- In a phone-only bug, check whether the locator matches a hidden desktop duplicate as well as the mobile control.
