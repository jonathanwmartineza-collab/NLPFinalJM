# Dragging Movements, WCAG 2.2 SC 2.5.7: a click or tap alternative for every drag

- Source: Understanding Success Criterion 2.5.7: Dragging Movements — https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html (accessed 2026-11-30)
- Publisher: W3C Web Accessibility Initiative (WAI)
- Licence: W3C Software and Document License (WAI page footer's permissive licence) · Copy in repo: link only

Why this matters for accessibility-specialist: sliders, sortable lists, kanban boards, carousels and drag-to-upload areas are common in apps; 2.5.7 is new in WCAG 2.2 and is often confused with keyboard access.

## Key facts
- WCAG 2.2 SC 2.5.7 Dragging Movements is Level AA: any function operated by dragging must also be achievable with a single pointer without dragging, unless dragging is essential or the behaviour belongs to the user agent and is unmodified.
- WCAG SC 2.5.7 defines a dragging movement as an operation where the pointer engages an element on the down-event and the element follows the pointer until the up-event.
- WCAG SC 2.5.7 defines a single pointer as input that targets one point at a time, such as a mouse, one finger on a touchscreen or a stylus.
- WCAG SC 2.5.7 users affected include people who cannot drag precisely and people using trackballs, head pointers, eye-gaze systems or speech-controlled mouse emulators.
- WCAG SC 2.5.7 versus keyboard access: making a drag keyboard-operable under SC 2.1.1 does not by itself pass 2.5.7; the two requirements are evaluated independently, so clickable or tappable controls are still needed.
- WCAG SC 2.5.7 versus SC 2.5.1 Pointer Gestures: the single-pointer alternative cannot rely only on a path-based gesture such as a swipe or flick, which would fail 2.5.1.
- WCAG SC 2.5.7 text input: a text field beside a slider, or numeric fields beside a colour wheel, is an acceptable non-drag alternative because text entry is device-agnostic.
- WCAG SC 2.5.7 alternatives may live in a different component on the same page, as long as the functionality is equivalent.
- WCAG SC 2.5.7 slider example: letting users click or tap anywhere on the track to move the thumb there satisfies the criterion.
- WCAG SC 2.5.7 list and board examples: a sortable list can offer move-up and move-down buttons after an item is selected, and a kanban board can offer a pop-up menu or arrow buttons to move a card to another column.
- WCAG SC 2.5.7 carousel and map examples: a draggable news carousel can offer previous and next buttons, and a draggable map can offer up, down, left and right buttons.
- WCAG SC 2.5.7 scrolling: browser scrolling, CSS overflow scroll areas and pull-to-refresh are user-agent features and are out of scope, unless the content suppresses native scrolling and implements its own.
- WCAG SC 2.5.7 sufficient technique G219 ensures an alternative is available for dragging movements that operate on content.
- WCAG SC 2.5.7 failure F108 is not providing a single-pointer method that avoids dragging.

## How to apply it here
- List every draggable element on the page (sliders, reorderable lists, splitters, upload drop zones, carousels) and try to complete each task with clicks or taps only.
- Recommend visible move or step buttons, click-on-track behaviour, or a numeric input as fixes, and test them with a mouse, touch and keyboard separately.
- For a file drop zone, a standard file-picker button is the usual single-pointer alternative.
