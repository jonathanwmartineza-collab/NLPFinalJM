# Labelling form controls: label, aria-label, aria-labelledby and placement

- Source: Labeling Controls (W3C WAI Forms Tutorial) — https://www.w3.org/WAI/tutorials/forms/labels/ (accessed 2026-11-30)
- Publisher: W3C Web Accessibility Initiative (WAI)
- Licence: W3C Software and Document License (WAI page footer's permissive licence) · Copy in repo: link only

Why this matters for accessibility-specialist: unlabelled inputs, icon-only buttons and placeholder-as-label fields are among the most frequent audit findings; this tutorial gives the ranked options for fixing them.

## Key facts
- WAI forms tutorial labelling principle: a label must describe the purpose of the form control, and the label and control must be associated either explicitly or implicitly.
- WAI forms tutorial benefit of association: a properly associated label gives a larger clickable area for selecting the control and lets assistive technology announce the correct label.
- WAI forms tutorial explicit labels: whenever possible use the label element with a for attribute that exactly matches the id of the form control.
- WAI forms tutorial implicit labels: when a script-generated control has no known id, wrap the control and its text inside the label element, though explicit labels are generally better supported by assistive technology.
- WAI forms tutorial visually hidden labels: when context makes the purpose clear, such as a search field beside a Search button, the label may be hidden visually but must remain in the code for screen reader and speech input users.
- WAI forms tutorial hiding technique: display:none and visibility:hidden also hide content from screen readers, so visually hidden labels use a CSS class that keeps text technically visible in a 1 by 1 pixel area.
- WAI forms tutorial aria-label: aria-label is well supported by screen readers but is not shown to sighted users, so use it only when the purpose is clear from surrounding content.
- WAI forms tutorial aria-labelledby: aria-labelledby takes the id of the element containing the label text, is well supported by assistive technology, and is likewise invisible as a label to sighted users.
- WAI forms tutorial title attribute: using title as the only label is less reliable and not recommended, because some screen readers do not treat title as a label replacement, and sighted users see it only as a hover tooltip.
- WAI forms tutorial buttons: a button element takes its label from its content, which may include markup such as a language change, while an input button takes its label from the value attribute.
- WAI forms tutorial label position: in left-to-right languages, labels go to the right of radio buttons and checkboxes and to the left of or directly above other fields.
- WAI forms tutorial labels above fields reduce horizontal scrolling for people with low vision and mobile users, though the choice depends on nearby fields and content.
- WAI forms tutorial mobile inputs: HTML input types such as number and date bring up a numeric keyboard or native date picker on mobile devices.
- WAI forms tutorial visible labels: designers sometimes propose dropping visible labels, but most users prefer or need visible labels to understand a form.

## How to apply it here
- In an audit, check every input, select and textarea for an accessible name in the order: label with for/id, wrapping label, aria-labelledby, aria-label; flag title-only or placeholder-only labels.
- For a chat composer or search box with an adjacent button, a visually hidden label is acceptable; an icon-only send button needs an accessible name such as "Send message".
- Recommend visible labels above fields on narrow screens, and test that clicking the label focuses the field.
