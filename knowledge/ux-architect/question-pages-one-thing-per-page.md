# Question pages and "one thing per page" (GOV.UK pattern)

- Source: Question pages — https://design-system.service.gov.uk/patterns/question-pages/ (accessed 2026-11-30)
- Publisher: Government Digital Service (UK), GOV.UK Design System
- Licence: OGL-UK-3.0 · Copy in repo: link only

Why this matters for ux-architect: sign-up, onboarding and booking flows are mostly sequences of questions. This pattern gives tested structural rules for each question page: what every page must contain, how many questions per page, back-button behaviour and when a progress indicator helps.

## Key facts
- The GOV.UK question pages pattern says every question page must have a back link, a page heading and a continue button; a progress indicator is optional and only if research shows it helps.
- GOV.UK "one thing per page": ask one question per page so people can focus, and group related questions on one page only when research shows that helps.
- On a GOV.UK question page, the label or legend of the single question doubles as the page heading, so screen reader users hear the question once.
- GOV.UK says to ask for each piece of information only once per journey; when the same information is needed again, pre-fill it or offer earlier answers to select.
- GOV.UK question pages should only ask for information the service really needs, and should allow "I do not know" or "I'm not sure" where those are valid answers.
- GOV.UK marks optional fields with "(optional)" in the label or legend and never marks mandatory fields with asterisks.
- GOV.UK question page headings must be unique across pages and describe the information on the current page; a section name such as "About you" goes in a caption above the heading, not in the heading.
- The GOV.UK pattern says never to break the browser back button: it should return people to the previous page as they last saw it; after a one-time action such as a payment, back should show a sensible message instead of repeating the action.
- The GOV.UK continue button is labelled "Continue", not "Next", and is aligned left so people do not miss it.
- GOV.UK hint text should be one short sentence without full stops, must not hold long explanations (screen readers read the whole hint on every focus), and must not contain links.
- For complex questions, GOV.UK uses a statement as the h1 (for example "Interview needs"), explanation in body text, then the specific question as the field label.
- GOV.UK advises testing a form without a progress indicator first and fixing question order and number before adding one; if used, it should be a simple caption such as "Question 3 of 9" shown only when the total can be calculated reliably.
- GOV.UK reports that one service removed a 12-step progress indicator with no reported effect on completion rates or times.
- The GOV.UK pattern advises avoiding range sliders that require click-and-drag, or providing a way to answer without dragging (WCAG 2.5.1 Pointer Gestures).

## How to apply it here
- In a flow map, give each question its own step with back, heading and Continue, and add an IF branch only where an answer changes the path.
- Mark the one-time actions (payment, submit) where the back button needs special handling.
- Default to no progress bar for short flows; add "Step X of Y" only when the count is fixed.
