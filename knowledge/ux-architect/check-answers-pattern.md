# Check your answers: the review step before submitting

- Source: Check answers — https://design-system.service.gov.uk/patterns/check-answers/ (accessed 2026-11-30)
- Publisher: Government Digital Service (UK), GOV.UK Design System
- Licence: OGL-UK-3.0 · Copy in repo: link only

Why this matters for ux-architect: checkout, booking and sign-up flows often end with a review step. This pattern defines where the review page sits, how "Change" links route people back and forth, and how the final button and declaration should work.

## Key facts
- The GOV.UK check answers page sits immediately before the confirmation screen in small to medium-sized transactions.
- For very large transactions with several sections, GOV.UK suggests a check answers page at the end of each section, tested with users, especially where different people complete different sections.
- GOV.UK says a check answers page helps people feel confident they completed every section and lets them catch and correct mistakes before submitting, which reduces error rates.
- When people need to check several items of the same type (such as several appointments), GOV.UK recommends the summary card component instead of a plain check answers list.
- The GOV.UK check answers page title tells people what to do, for example "Check your answers before sending your application", because people may otherwise miss the submit button at the bottom.
- The GOV.UK check answers page must make clear that the transaction is not complete until the person confirms their information is correct.
- The GOV.UK check answers page shows only relevant sections; questions skipped by branching (such as overseas questions for a UK resident) are not shown.
- Each row on a GOV.UK check answers page shows the question, the answer and a "Change" link, and each Change link carries visually hidden text naming what it changes (for example "name").
- When someone follows a Change link, GOV.UK pre-fills the earlier question page so it looks as the person last saw it.
- After a change, the GOV.UK Continue button returns the person straight to the check answers page instead of making them go through the rest of the journey again.
- If a changed answer triggers new questions, GOV.UK asks those questions before returning the person to the check answers page.
- A skipped optional question is shown as "Not provided" on the GOV.UK check answers page.
- The GOV.UK check answers submit button names the action it performs, with examples such as "Send your claim form" and "Accept and send", often under a short declaration that the details are correct.
- GOV.UK's default check answers layout is two-thirds width, which keeps Change links close to the answers for screen magnifier users; a full-width layout suits long answers.

## How to apply it here
- In a flow, draw Change links as loops back to the question and then back to the review, not forward through the remaining steps.
- Add a branch for "change triggers new questions" so the loop is complete.
- Make the final button a verb plus object (for example "Confirm booking"), never "Submit".
