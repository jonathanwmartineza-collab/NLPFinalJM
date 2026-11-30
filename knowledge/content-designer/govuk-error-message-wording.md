# Writing form error messages: the GOV.UK Design System rules

- Source: Error message — https://design-system.service.gov.uk/components/error-message/ (accessed 2026-11-30)
- Publisher: Government Digital Service (UK), GOV.UK Design System
- Licence: OGL-UK-3.0 · Copy in repo: link only

Why this matters for content-designer: visitors often ask for friendlier sign-up or form errors. These are tested, specific wording rules for validation messages, including words to avoid and when an error message is the wrong tool.

## Key facts
- The GOV.UK error message component is for validation errors only: show the message next to the field and repeat it in the error summary at the top of the page.
- GOV.UK says not to use a field error message when the person is not eligible, lacks permission, or hits a capacity limit, because those are service problems the user cannot fix; send them to a page that explains the problem and the next step.
- A good GOV.UK error message says what happened and how to fix it, in plain English and positive language; read it aloud to check that it sounds natural.
- GOV.UK error messages should reuse the wording of the question or label, for example "How many hours do you work a week?" pairs with "Enter how many hours you work a week".
- Words to avoid in error messages, per GOV.UK: "forbidden", "illegal", "prohibited", "you forgot", "valid" and "invalid", technical codes such as "error 0x0000000643", and jokey words such as "oops".
- GOV.UK advises against "please" in error messages because it implies the fix is optional, and against "sorry" because an apology does not help anyone fix the problem.
- Generic error messages are banned by GOV.UK: "An error occurred", "Answer the question", "Select an option", "Fill in the field" and "This field is required" all fail because they do not say what to do.
- Error messages for a text field should be tailored to the error type: empty, too long, too short, characters not allowed, or wrong format each get their own message.
- For an empty field, GOV.UK uses an instruction ("Enter your first name"); for an entry that breaks a rule, it uses a description ("First name must be 35 characters or less").
- An error message should not repeat an example that the hint text already shows on screen, such as a sample National Insurance number.
- The error message next to a field and the matching entry in the error summary must use exactly the same words, so the message makes sense out of context.
- GOV.UK error messages include a visually hidden "Error:" prefix so screen reader users hear that the text is an error; the prefix can be translated for other languages.
- After a validation error, keep every answer the person entered, both correct and incorrect, so they can see what went wrong and do not retype anything (guidance added January 2024).
- GOV.UK suggests tracking how often each error message is shown, to find confusing questions and redesign the journey.

## How to apply it here
- When rewriting a visitor's form errors, give one message per error type per field, not one catch-all "invalid input" line.
- Start empty-field errors with the verb from the label ("Enter", "Select", "Choose"); write rule-breaking errors as "X must be ...".
- Strip "please", "sorry", "oops" and "invalid" from validation copy; keep "sorry" only for real service failures.
- If the problem is eligibility, permissions or an outage, recommend a dedicated page or state, not a red field message.
