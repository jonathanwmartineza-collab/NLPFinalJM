# WAI-ARIA APG Dialog (Modal) pattern: focus and ARIA for a dialog component

- Source: Dialog (Modal) Pattern (ARIA Authoring Practices Guide) — https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/ (accessed 2026-11-30)
- Publisher: W3C Web Accessibility Initiative (WAI)
- Licence: unconfirmed (W3C-published page; licence footer not checked) · Copy in repo: link only

Why this matters for design-systems-lead: a modal dialog is one of the hardest shared components to get right. The APG pattern gives the exact focus rules and ARIA attributes the component spec and its tests should encode.

## Key facts
- The APG Dialog (Modal) pattern defines a modal dialog as a window over the main window or another dialog, where windows underneath are inert and cannot be interacted with.
- In the APG modal dialog pattern, Tab and Shift+Tab stay inside the dialog: Tab on the last tabbable element wraps to the first, and Shift+Tab on the first wraps to the last.
- In the APG modal dialog pattern, Escape closes the dialog.
- When a modal dialog opens, focus moves inside it, generally to the first focusable element, but the APG lists cases where another starting point is better.
- If a dialog holds long or structured content (lists, tables, several paragraphs), APG advises adding tabindex="-1" to a static element at the start, such as the title, and focusing it first.
- For a dialog that confirms an action that is hard to undo, such as deleting data or a payment, APG advises initial focus on the least destructive action.
- When a modal dialog closes, focus returns to the element that opened it, unless that element no longer exists or the workflow logically continues elsewhere.
- APG strongly recommends that every dialog's tab sequence include a visible close control with role button, such as a close icon or a Cancel button.
- The APG modal dialog container has role dialog, aria-modal set to true, and a name from aria-labelledby pointing at a visible title or from aria-label.
- APG says to omit aria-describedby on a dialog whose content has structure (lists, tables, several paragraphs), since reading it as one string is hard to follow.
- APG warns to set aria-modal="true" only when code truly blocks all interaction outside the dialog and the styling visually obscures the content behind it.
- The aria-modal property, introduced in ARIA 1.1, replaces the older approach of setting aria-hidden="true" on everything outside the dialog.
- The APG dialog keyboard notes define a tabbable element as one with tabindex zero or greater, and strongly discourage tabindex values above 0.
- The alertdialog role is a special dialog role for brief, important messages that need the user's attention, described in a separate APG pattern.

## How to apply it here
- Base the dialog component on the native dialog element opened with showModal(), then check the spec against these APG rules for initial focus, Escape, focus return and labelling.
- Give the component required title and close-label props so every instance has an accessible name and a visible close button.
- Add a danger-confirm variant that sets initial focus on Cancel.
