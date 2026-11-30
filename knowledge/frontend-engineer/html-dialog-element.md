# The HTML dialog element for modals and pop-ups

- Source: `<dialog>`: The Dialog element (MDN HTML reference) — https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog (accessed 2026-11-30)
- Publisher: Mozilla (MDN Web Docs)
- Licence: CC-BY-SA-2.5 (or any later version; code samples CC0), per MDN's attribution and licensing page · Copy in repo: link only

Why this matters for frontend-engineer: confirmation boxes, sign-in modals and settings panels are common; the native dialog element gives focus handling, Escape, inert background and a backdrop that custom div modals usually get wrong.

## Key facts
- The HTML dialog element represents a modal or non-modal dialog box; its implicit ARIA role is dialog, alertdialog is also permitted, and its DOM interface is HTMLDialogElement.
- MDN marks the dialog element Baseline Widely available, supported across browsers since March 2022.
- dialog.showModal() opens a modal dialog that makes the rest of the page inert, while dialog.show() opens a non-modal dialog that leaves the page usable.
- MDN recommends opening a dialog with show() or showModal() instead of toggling the open attribute, because a dialog opened only through the open attribute has no method to reopen it once dismissed.
- The dialog closedby attribute takes any (light dismiss by clicking outside, Esc or code), closerequest (Esc, mobile back gesture or code) or none (code only); a showModal() dialog defaults to closerequest and others default to none.
- A form inside a dialog with method="dialog" closes the dialog on submit without sending the data, and the dialog returnValue becomes the value of the button that was pressed.
- A dialog's returnValue can also be set with close(value) or requestClose(value); requestClose fires the cancel event first, which can prevent closing in some cases.
- The dialog cancel event fires on Esc or requestClose(), and the dialog close event fires whenever the dialog closes by any route.
- A required field inside a method="dialog" form blocks closing by submit until it has a value; add formnovalidate to the cancel button to skip that check.
- A modal dialog opened with showModal() closes on Esc by default, a non-modal dialog does not, and with several modals open Esc closes only the last one shown.
- When a dialog opens with showModal(), focus moves to its first focusable element; MDN advises putting autofocus on the element users act on first, or on the close button.
- Never add tabindex to a dialog element itself; the dialog is not interactive and does not receive focus, only its contents do.
- showModal() sets aria-modal="true" implicitly, while show() or the open attribute expose aria-modal="false".
- The ::backdrop pseudo-element styles the layer behind a modal dialog, and the :modal and :open pseudo-classes target dialog state.
- Animating a dialog's entry with CSS transitions needs @starting-style plus display and overlay in the transition list with transition-behavior: allow-discrete.

## How to apply it here
- Use dialog with showModal() for modals, label it with a visible heading, and always include an explicit close button.
- Read returnValue in the close event rather than wiring separate click handlers to each button.
