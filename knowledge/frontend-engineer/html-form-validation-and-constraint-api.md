# HTML form validation and the Constraint Validation API

- Source: Client-side form validation (MDN Learn web development) — https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation (accessed 2026-11-30)
- Publisher: Mozilla (MDN Web Docs)
- Licence: CC-BY-SA-2.5 (or any later version; code samples CC0), per MDN's attribution and licensing page · Copy in repo: link only

Why this matters for frontend-engineer: sign-up and checkout forms are frequent requests, and the browser already provides validation attributes, CSS states and a JavaScript API that should be used before any custom code or library.

## Key facts
- Client-side form validation is not a security measure: it is easy to bypass, so every form value must be validated again on the server.
- MDN recommends starting with built-in HTML validation attributes and adding JavaScript only where the HTML features are not enough.
- The HTML required attribute blocks submission of an empty field; for a radio group sharing one name, required on any radio means one radio in the group must be checked.
- The HTML minlength and maxlength attributes limit text length for input and textarea, but length constraints are only checked for user input, not for values set by script.
- The HTML step attribute defaults to 1 on number inputs, so a value such as 3.2 is invalid unless the step value allows it.
- The HTML pattern attribute takes a case-sensitive regular expression; an empty optional field is not invalid even with a pattern, and textarea does not support pattern.
- The CSS pseudo-classes :valid and :invalid match fields immediately, while :user-valid and :user-invalid only match after the user has interacted with the control, which avoids showing errors on untouched fields.
- The ValidityState object (element.validity) exposes flags valueMissing, typeMismatch, patternMismatch, tooLong, tooShort, rangeOverflow, rangeUnderflow and valid.
- In the Constraint Validation API, checkValidity() returns true or false and fires an invalid event on failure, and reportValidity() reports invalid fields to the user.
- In the Constraint Validation API, setCustomValidity(message) marks a field invalid with that message, and setCustomValidity("") makes it valid again; any non-empty custom error blocks submission.
- The novalidate attribute on a form turns off the browser's automatic error bubbles but keeps the Constraint Validation API and the :valid and :invalid pseudo-classes working.
- Native browser validation messages cannot be styled with CSS and follow the browser's language, not the page's, which is the main reason to write custom messages.
- MDN's accessible custom-error pattern puts the message in an element with aria-live="polite" so screen readers announce it.
- MDN advises marking required fields visibly (for example with an asterisk), writing explicit messages that say what went wrong and where, and asking only for data that is really needed.

## How to apply it here
- Build forms with label, type, required, minlength and autocomplete first; style errors with :user-invalid so untouched fields stay calm.
- For custom wording, use novalidate plus validity flags and an aria-live message element tied to the field.
- Never present client checks as protection; say plainly that the server must re-validate.
