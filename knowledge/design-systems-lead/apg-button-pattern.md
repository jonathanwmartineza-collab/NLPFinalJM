# WAI-ARIA APG Button pattern: keyboard and ARIA for a button component

- Source: Button Pattern (ARIA Authoring Practices Guide) — https://www.w3.org/WAI/ARIA/apg/patterns/button/ (accessed 2026-11-30)
- Publisher: W3C Web Accessibility Initiative (WAI)
- Licence: unconfirmed (W3C-published page; licence footer not checked) · Copy in repo: link only

Why this matters for design-systems-lead: "design one button component with all its variants" is a typical request. The APG Button pattern defines the keyboard model, roles and states that every variant of the component spec must keep.

## Key facts
- The APG Button pattern defines a button as a widget that triggers an action or event, such as submitting a form, opening a dialog, cancelling an action or deleting something.
- The APG Button pattern notes a common convention: a button that opens a dialog gets an ellipsis at the end of its label, as in "Save as…".
- The APG Button pattern lists three kinds of button: the ordinary command button, the toggle button and the menu button.
- An APG toggle button is a two-state button that exposes its state with aria-pressed set to true (on) or false (off).
- The APG Button pattern stresses that a toggle button's label must not change when its state changes; a "Mute" toggle stays "Mute" with aria-pressed, or else the label changes and aria-pressed is dropped.
- An APG menu button is a button with aria-haspopup set to menu or true, following the separate menu button pattern.
- The APG Button keyboard model: when the button has focus, both Space and Enter activate it.
- After a button opens a dialog, focus moves inside the dialog; after a button closes a dialog, focus usually returns to the button that opened it.
- If a button's action does not dismiss the current context (an Apply or Recalculate button), focus normally stays on the button after activation.
- The APG Button pattern requires role button and an accessible name, computed from the button's text by default or supplied with aria-labelledby or aria-label.
- When a button's action is unavailable, the APG Button pattern sets aria-disabled to true; a description of the function can be linked with aria-describedby.
- The APG Button pattern warns that buttons and links do different jobs; an element styled as a link that performs an action should be redesigned so its look matches its button role.

## How to apply it here
- Build the button component on the native button element, which supplies role, Space and Enter activation and focusability for free; document the variants (primary, secondary, danger, ghost) as styling only.
- Add a toggle variant that uses aria-pressed with a fixed label, and an icon-only variant that requires an aria-label prop.
- In the state table, specify where focus goes after activation for dialog-opening and dialog-closing buttons.
