# Keyboard, WCAG SC 2.1.1: everything operable from a keyboard interface

- Source: Understanding Success Criterion 2.1.1: Keyboard — https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html (accessed 2026-11-30)
- Publisher: W3C Web Accessibility Initiative (WAI)
- Licence: W3C Software and Document License (WAI page footer's permissive licence) · Copy in repo: link only

Why this matters for accessibility-specialist: keyboard access is the first manual check in any audit and the base requirement behind menus, dialogs and custom widgets; knowing exactly what 2.1.1 does and does not require prevents both missed failures and false failures.

## Key facts
- WCAG SC 2.1.1 Keyboard is Level A: all functionality must be operable through a keyboard interface without specific timings for individual keystrokes, except where the underlying function depends on the path of the user's movement.
- WCAG SC 2.1.1 path exception covers the underlying function, not the input technique: handwriting needs a path, but text entry does not, so text entry must still work by keyboard.
- WCAG SC 2.1.1 path-dependent examples that are excepted include freehand drawing and watercolour painting, while drawing straight lines, regular shapes, resizing windows and dragging objects to a location are not path-dependent and must work by keyboard.
- WCAG SC 2.1.1 timing: requiring several keystrokes within a short time, or holding a key down for a long time before it registers, counts as a specific timing and is not allowed.
- WCAG SC 2.1.1 keyboard emulators include speech input software, sip-and-puff software, on-screen keyboards and scanning software, which all rely on the keyboard interface.
- WCAG SC 2.1.1 MouseKeys: operating content with a keyboard-driven mouse emulator such as MouseKeys does not count, because the application still sees pointer input.
- WCAG SC 2.1.1 conventions: buttons normally activate with both Enter and Space, but a custom button that reacts only to Enter still passes 2.1.1, although following platform conventions is encouraged.
- WCAG SC 2.1.1 does not require every pointer-operable control to be focusable, only that keyboard users can perform the same or comparable actions some way.
- WCAG SC 2.1.1 search form example: a search form whose submit button cannot take focus still passes when pressing Enter in the text field submits the search.
- WCAG SC 2.1.1 drag-and-drop example: an application with drag and drop passes when it also supports cut and paste or form controls to move objects.
- WCAG SC 2.1.1 sufficient techniques include G202 keyboard control for all functionality, H91 using HTML form controls and links, SCR35 using the onclick event of anchors and buttons, and SCR2 redundant keyboard and mouse handlers.
- WCAG SC 2.1.1 failure F54 is using only pointing-device-specific event handlers, including gestures, for a function.
- WCAG SC 2.1.1 failure F55 is using script to remove focus when an element receives it, which also fails 2.4.7, 2.4.13 and 3.2.1.
- WCAG SC 2.1.1 failure F42 is emulating links with non-link elements in a way that fails keyboard access, also affecting 1.3.1, 2.1.3 and 4.1.2.

## How to apply it here
- Run a full mouse-free pass of each core task; any action reachable only by hover, mouseover or gesture handlers is an F54 failure.
- Check that scrollable panels, such as a chat transcript or a wide code block, can receive keyboard focus so their content can be scrolled.
- Search code for element.blur() on focus handlers (F55) and for div or span elements used as links (F42).
