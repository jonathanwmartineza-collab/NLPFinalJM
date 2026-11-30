# Form validation: when to validate and how to show errors

- Source: Validation (GOV.UK Design System pattern) — https://design-system.service.gov.uk/patterns/validation/ (accessed 2026-11-30)
- Publisher: Government Digital Service (UK), GOV.UK Design System
- Licence: OGL-UK-3.0 · Copy in repo: link only

Why this matters for ux-architect: every form flow needs an error state. This pattern sets the timing of validation, what to accept and reject, and the exact page behaviour after a failed submit (title, summary, focus, kept answers), which is structural work rather than wording.

## Key facts
- The GOV.UK validation pattern says to validate when the person submits (presses Continue or Submit), not when they leave a field.
- GOV.UK warns against validating a field before the person has finished typing, because it causes problems for slower typists.
- GOV.UK allows inline validation only when user research shows it helps more than it harms; the character count component is the example given.
- GOV.UK validation should reject answers that cannot be correct (such as month 13 in a date of birth), answers too ambiguous to use, and missing answers to required questions.
- GOV.UK validation should ignore unwanted characters such as spaces, hyphens, brackets, dashes and full stops in numbers and codes, extra characters added by copy-and-paste, and characters added by dictation software.
- GOV.UK recommends accepting different formats when the meaning is clear, for example postcodes with or without spaces.
- The GOV.UK validation pattern says validation must not be used to check eligibility or permission; instead send the person to a page explaining why and what to do next.
- After a failed submit, GOV.UK adds "Error: " to the start of the page title so screen readers announce the problem early.
- After a failed submit, GOV.UK shows an error summary at the top of the page and moves keyboard focus to it, plus an error message next to each field with a problem.
- After a failed submit, GOV.UK redisplays the page with the person's answers still filled in so they can fix the answer without retyping.
- GOV.UK says to always implement server-side validation, because client-side checks can be bypassed and JavaScript can fail to load; client-side validation is added only for a researched user need.
- GOV.UK turns off browser HTML5 validation with the novalidate attribute on forms, and does not add the required attribute to inputs, so its own accessible error components are used instead.
- The GOV.UK validation page notes open research questions, including whether omitting the required attribute causes problems for screen reader users.

## How to apply it here
- In every state inventory, include a "submit failed" row: title prefix, focused error summary, per-field messages, answers kept.
- Specify which characters a field should silently strip (spaces in phone numbers, card numbers, codes) before writing any error.
- Route eligibility and permission failures to their own page in the flow, not to a field error.
