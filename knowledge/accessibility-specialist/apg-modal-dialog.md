# Accessible modal dialogs: focus, keys and ARIA (APG Dialog (Modal) pattern)

- Source: Dialog (Modal) Pattern (ARIA Authoring Practices Guide) — https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/ (accessed 2026-11-30)
- Publisher: W3C Web Accessibility Initiative (WAI)
- Licence: W3C Software and Document License (WAI page footer's permissive licence) · Copy in repo: link only

Why this matters for accessibility-specialist: modals, settings panels and confirmation boxes are among the most common sources of keyboard traps, lost focus and silent screen-reader experiences; this pattern gives the testable rules.

## Key facts
- APG modal dialog definition: a dialog is a window overlaid on the primary window or another dialog, and windows under a modal dialog are inert, so users cannot interact with content outside it.
- APG modal dialog tab containment: Tab and Shift+Tab stay inside a modal dialog; Tab on the last tabbable element wraps to the first, and Shift+Tab on the first wraps to the last.
- APG modal dialog Escape key: pressing Escape closes the dialog.
- APG modal dialog opening focus: when a dialog opens, focus moves to an element inside it, generally the first focusable element, but the best target depends on the content.
- APG modal dialog long content: if the dialog holds lists, tables or several paragraphs, or the first control would scroll the start out of view, put tabindex="-1" on a static element at the top (such as the title) and focus that.
- APG modal dialog destructive actions: for a final step that is hard to undo, such as deleting data or completing a payment, initial focus may go on the least destructive action.
- APG modal dialog closing focus: when the dialog closes, focus returns to the element that opened it, unless that element no longer exists or the workflow makes another element a more logical next step.
- APG modal dialog close control: the tab sequence of every dialog should include a visible element with role button that closes it, such as a close icon or a Cancel button.
- APG modal dialog roles: the container has role dialog, every element needed to operate it is a descendant of that container, and the container has aria-modal="true".
- APG modal dialog label: the dialog has aria-labelledby pointing at a visible title, or an aria-label.
- APG modal dialog description: aria-describedby is optional and helps only for simple descriptive text; omit it when the content has structure such as lists, tables or multiple paragraphs.
- APG modal dialog aria-modal warning: set aria-modal="true" only when code blocks all interaction outside the dialog and visual styling obscures the outside content, because some assistive technology users cannot perceive outside content once a dialog is marked modal.
- APG modal dialog legacy approach: when aria-hidden is used instead of aria-modal, set aria-hidden="true" on each element of the inert layer and never place the dialog inside an aria-hidden element.
- APG modal dialog alertdialog: the alertdialog role is a special dialog for brief, important messages that divert the user's attention.

## How to apply it here
- Test every modal by keyboard: open it, confirm focus lands inside, Tab past the last control to confirm wrapping, press Escape, and confirm focus returns to the trigger.
- Test with a screen reader that the dialog name is announced on open and that content behind it cannot be reached by virtual cursor.
- Report a missing visible close button, a positive tabindex, or focus dropped to the page top after closing as findings with the exact fix from these rules.
