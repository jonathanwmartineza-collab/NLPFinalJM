# Accessible form error and success notifications

- Source: User Notifications (W3C WAI Forms Tutorial) — https://www.w3.org/WAI/tutorials/forms/notifications/ (accessed 2026-11-30)
- Publisher: W3C Web Accessibility Initiative (WAI)
- Licence: unconfirmed · Copy in repo: link only

Why this matters for frontend-engineer: "make an accessible sign-up form with clear error messages" needs more than red borders; the W3C WAI tutorial says where messages go, when to show them and how assistive technology finds them.

## Key facts
- The W3C WAI forms tutorial asks for both in-line feedback at or near each control and overall feedback after submission.
- Form error messages should be short, easy to understand and say how to fix the problem; success messages should confirm that the task is complete.
- For overall form feedback, the main heading can state success or failure; for errors it should include the word "error" and, where helpful, the number of errors.
- Putting the form result in the page title element helps screen reader users, who hear the title as soon as the page loads, especially when the main heading sits after long navigation.
- A form error summary belongs at the top of the page before the form, under a distinctive heading; each listed error names the field's label, describes the problem, explains the fix and links to the field with an in-page link.
- When a form error summary is updated dynamically without a page load, place it in a prominent container with role="alert" so assistive technology users are notified.
- Each form field should be tied to its error message with aria-describedby.
- After a form is submitted with errors, the W3C WAI tutorial recommends moving keyboard focus to the first input that contains an error.
- For instant feedback while typing, such as username availability, use aria-live="polite" so the message is read after the user pauses rather than on every keystroke.
- Fields with a required format, such as dates, should be checked when the user leaves the field, not while typing, because typing-time checks show errors too early; aria-live="assertive" reads that message before the next focused element.
- Scaled feedback, such as password strength, can combine colour, a meter, text labels like Weak, Okay and Strong, and an estimated cracking time.
- Form notifications should combine text with visual cues, for example an error icon and a red border alongside the message text.
- A dialog is suitable when other notifications are likely to be missed; custom dialogs must match the keyboard support and user settings that a native alert() respects.
- The W3C WAI notifications tutorial maps to WCAG 3.3.1 Error Identification (Level A) and 3.3.3 Error Suggestion (Level AA), and cites techniques ARIA19 (role=alert or live regions) and ARIA21 (aria-invalid).

## How to apply it here
- On submit failure: render an error summary with links, update the heading or title, and focus the first invalid field.
- Wire every error with aria-describedby and aria-invalid, and use polite live regions only for as-you-type checks.
