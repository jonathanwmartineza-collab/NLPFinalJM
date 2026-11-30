# The four rules of ARIA use: native HTML first, keyboard always

- Source: Using ARIA (W3C Discontinued Draft, 24 February 2026) — https://www.w3.org/TR/using-aria/ (accessed 2026-11-30)
- Publisher: W3C Accessible Rich Internet Applications Working Group
- Licence: W3C Software and Document Notice and License 2023 (stated as "permissive document license") · Copy in repo: link only

Why this matters for accessibility-specialist: most ARIA bugs in audits come from adding roles to the wrong element, hiding focusable controls, or building custom widgets that only work with a mouse; these four rules are the quickest way to explain the fix.

## Key facts
- Using ARIA document status: Using ARIA was published on 24 February 2026 as a W3C Discontinued Draft; the four rules of ARIA are kept for reference, and the ARIA Authoring Practices Guide (APG) is named as the place for further pattern guidance.
- First rule of ARIA use: if a native HTML element or attribute already has the semantics and behaviour you need built in, use it instead of re-purposing another element and adding an ARIA role, state or property.
- First rule of ARIA use exceptions: ARIA may be needed when the HTML feature is not implemented or lacks accessibility support, when design constraints mean the native element cannot be styled as required, or when the feature does not exist in HTML.
- Second rule of ARIA use: do not change native semantics unless you really have to; for a heading that acts as a tab, wrap the heading in an element with role="tab" rather than putting role="tab" on the h2.
- Second rule of ARIA use note: building an interactive control from a non-interactive element means adding both ARIA semantics and scripted behaviour, so a native button element is much easier and better than a styled div.
- Second rule of ARIA use fallback note: native elements with similar semantics may be used as a skeleton, for example HTML list elements underneath a scripted ARIA tree widget.
- Third rule of ARIA use: all interactive ARIA controls must be usable with the keyboard; anything a user can click, tap, drag, drop, slide or scroll must also be reachable and operable by keyboard.
- Third rule of ARIA use example: an element with role="button" must be able to receive focus and must activate with both Enter (Return on macOS) and the Space key.
- Fourth rule of ARIA use: never put role="presentation" or aria-hidden="true" on a focusable element, because some users will then land focus on nothing.
- Fourth rule of ARIA use ancestors: aria-hidden="true" on a parent of a visible button also hides that button, so this is the same failure.
- Fourth rule of ARIA use allowed case: a control that cannot be seen or interacted with may take aria-hidden="true" only if it is also removed from focus, for example with tabindex="-1".
- Fourth rule of ARIA use display note: an element hidden with display:none or visibility:hidden, on itself or an ancestor, is not focusable and is removed from the accessibility tree, so adding aria-hidden or tabindex="-1" is unnecessary.

## How to apply it here
- In every audit, search for div or span elements with click handlers or role="button" and recommend a native button or link first, citing the first rule.
- Grep for aria-hidden="true" and check that no focusable element sits inside it; a tab stop that reads as nothing is a serious finding.
- When a visitor asks "which ARIA should I add?", answer with the native element first, then the APG pattern only if no native element fits.
- Note the document's Discontinued Draft status when citing it; cite the rules as established guidance, not as a WCAG requirement.
