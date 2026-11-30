# ARIA ground rules before using any widget pattern

- Source: Read Me First (ARIA Authoring Practices Guide) — https://www.w3.org/WAI/ARIA/apg/practices/read-me-first/ (accessed 2026-11-30)
- Publisher: W3C Web Accessibility Initiative (WAI)
- Licence: unconfirmed · Copy in repo: link only

Why this matters for frontend-engineer: the front-end rule is semantic HTML first and ARIA only when needed; this W3C page explains why misused ARIA harms screen reader users and what an ARIA role commits the developer to.

## Key facts
- The ARIA Authoring Practices Guide (APG) opens with the principle that no ARIA is better than bad ARIA, because incorrect ARIA misrepresents the interface to assistive technology users.
- The APG describes ARIA roles, states and properties as working like CSS for assistive technologies: they shape how screen reader users experience content.
- APG principle "a role is a promise": giving a div role="button" commits the developer to adding the JavaScript keyboard behaviour that a real button provides.
- ARIA roles add no keyboard behaviour and no styling; native HTML elements such as button and input bring that behaviour themselves.
- APG principle "ARIA can both cloak and enhance": ARIA can override native meaning (cloak), for example an aria-label replacing visible link text, or add meaning (enhance), for example aria-pressed on a Mute button.
- ARIA can unintentionally break native semantics: a table given role="log" is no longer perceived as a table, and a ul given role="navigation" loses its list items.
- The APG patterns show ARIA 1.2 as specified and contain no workarounds for gaps in browser or assistive technology support.
- The APG says assistive technology interoperability testing is essential before using its example code in production, across the browser and screen reader combinations of the target audience.
- The APG example JavaScript and CSS target the most recent Chrome, Firefox and Safari at the time of writing.
- The APG does not state which examples work on mobile browsers or touch interfaces, notes that some ARIA features are unsupported in every mobile browser, and says there is no standard touch interaction approach across mobile browsers.

## How to apply it here
- Reach for button, a with href, input, details and dialog before any role attribute.
- When a custom widget is unavoidable, follow its APG pattern fully (roles, states and keyboard) and test with at least one real screen reader on desktop and on a phone.
- Do not claim mobile screen reader support for an APG-based widget without testing it on a device.
