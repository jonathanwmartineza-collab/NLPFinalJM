# Focus Not Obscured (Minimum), WCAG 2.2 SC 2.4.11: sticky headers, banners and chat panels

- Source: Understanding Success Criterion 2.4.11: Focus Not Obscured (Minimum) — https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html (accessed 2026-11-30)
- Publisher: W3C Web Accessibility Initiative (WAI)
- Licence: W3C Software and Document License (WAI page footer's permissive licence) · Copy in repo: link only

Why this matters for accessibility-specialist: sticky headers, sticky composers, cookie banners and floating chat windows are common in modern sites and can hide the element a keyboard user just tabbed to; 2.4.11 is new in WCAG 2.2.

## Key facts
- WCAG 2.2 SC 2.4.11 Focus Not Obscured (Minimum) is Level AA and requires that a component receiving keyboard focus is not entirely hidden by author-created content.
- WCAG SC 2.4.11 allows partial obscuring at AA; having none of the focused component obscured is the stricter AAA criterion SC 2.4.12 Focus Not Obscured (Enhanced).
- WCAG SC 2.4.11 typical culprits are sticky headers, sticky footers and non-modal dialogs that cover the focused item as the user tabs through the page.
- WCAG SC 2.4.11 cookie banners: a sticky cookie banner fails if it entirely hides a focused component; passing options include making the banner modal, using CSS scroll padding, or closing a no-action notification when it loses focus.
- WCAG SC 2.4.11 sufficient technique C43 uses CSS scroll-padding so the page scrolls the focused item clear of fixed content.
- WCAG SC 2.4.11 failure F110 is a sticky footer or header completely hiding focused elements.
- WCAG SC 2.4.11 measures the focused component, not its focus indicator; a fully hidden external focus indicator would more likely fail SC 2.4.7 Focus Visible.
- WCAG SC 2.4.11 and dimming overlays: a semi-transparent or blurred overlay over the focused item may pass 2.4.11 yet fail SC 1.4.11 Non-text Contrast, so check the focus indicator's contrast under the overlay.
- WCAG SC 2.4.11 user-movable panels: when users can reposition content, only the initial position of that movable content is tested.
- WCAG SC 2.4.11 user-opened content: if the user opened the content and can reveal the focused item without moving focus, for example by pressing Escape or scrolling with keys, the criterion passes.
- WCAG SC 2.4.11 non-persistent disclosures such as menus, select lists, combobox lists, date pickers and tooltips do not fail, unless they stay open after an item is chosen or focus has moved away.
- WCAG SC 2.4.11 persistent disclosures such as accordions, chatbots and side navigation can pass by displacing content, reflowing content, trapping the tab ring until dismissed, opening into empty space, or collapsing when focus leaves.
- WCAG SC 2.4.11 modal dialogs: a properly built modal always passes because it takes focus on appearance and blocks interaction outside it.
- WCAG SC 2.4.11 benefits keyboard, switch, speech-input, sip-and-puff and on-screen keyboard users, plus magnifier users and people with attention or memory limitations.

## How to apply it here
- Tab through every page with sticky elements at normal size and at 200 to 400% zoom; record any step where the focused control vanishes behind a header, footer or panel.
- Recommend scroll-padding-top and scroll-padding-bottom equal to the sticky element heights as the first fix (C43).
- For a floating chat window that stays open, check that Escape closes it or that tabbing past it does not land focus underneath it.
