# Labelling form controls in generated contact and signup blocks

- Source: Labeling Controls (Forms Tutorial) — https://www.w3.org/WAI/tutorials/forms/labels (accessed 2026-11-30)
- Publisher: W3C Web Accessibility Initiative (WAI), Education and Outreach Working Group
- Licence: W3C permissive licence for WAI material ("Permission to Use WAI Material"; software under the W3C Software License), as stated in the page footer · Copy in repo: link only

Why this matters for template-systems-engineer: contact forms, newsletter signups and booking blocks are common in generated pages, and "labels on every field" is a rule of the block library. This tutorial says how to attach them correctly.

## Key facts
- The W3C forms tutorial says every form control, including text fields, checkboxes, radio buttons and drop-down menus, needs a label, usually with the HTML label element.
- Explicit label association sets the label element's for attribute to exactly the same value as the control's id attribute.
- Implicit label association wraps the control inside the label element; it suits controls generated without an id, but explicit labels are better supported by assistive technology.
- In left-to-right languages, labels go to the right of checkboxes and radio buttons, and to the left of or directly above other fields.
- A label can be hidden visually with a clipping "visually hidden" CSS class but must stay in the code for screen-reader and speech-input users.
- Hiding a label with display: none or visibility: hidden also hides it from assistive technology, so those methods do not work for labels.
- aria-label gives a control an accessible name that assistive technology reads but sighted users do not see; use it only when the purpose is clear from the surrounding content.
- aria-labelledby names a control by pointing at the id of another element that holds the label text, with the same visibility caveat as aria-label.
- The title attribute is not a reliable label because some assistive technologies do not treat it as one; it only shows as a hover tooltip.
- An HTML button element takes its accessible name from its content; input type="submit" and type="button" use the value attribute, and input type="image" uses the alt attribute.
- HTML5 input types such as email and tel bring up suitable virtual keyboards on mobile, and most users prefer or need visible labels.
- Form labels relate to WCAG success criteria 1.3.1 Info and Relationships, 2.4.6 Headings and Labels, 3.3.2 Labels or Instructions and 4.1.2 Name, Role, Value.

## How to apply it here
- In a form block, render every field as a visible label element with a for attribute matching a generated, unique id on the input.
- Let the schema give each field a label text and a type from a fixed enum (text, email, tel, textarea), and never let a field render without its label.
- Give the submit control a button element whose text comes from the schema, with a safe default such as "Send".
