# Pointer Events for mouse, touch and pen input in games

- Source: Pointer events - Web APIs | MDN — https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events (accessed 2026-11-30)
- Publisher: Mozilla (MDN Web Docs)
- Licence: CC-BY-SA-2.5 (prose; code samples CC0-1.0) · Copy in repo: link only

Why this matters for creative-technologist: phone games, drag-to-spin 3D viewers and mouse-reactive art all need one input model that works for mouse, finger and pen without the page scrolling or zooming underneath.

## Key facts
- Pointer events are one DOM event model for mouse, pen/stylus and touch input; Pointer Events have been Baseline widely available across browsers since July 2020.
- PointerEvent extends MouseEvent, so it has client coordinates and button states plus pointerId, pointerType, isPrimary, pressure, width, height, tiltX, tiltY and twist.
- PointerEvent pointerType tells which device caused the event, such as "mouse", "pen" or "touch", for cases that need device-specific handling.
- PointerEvent pressure is normalised from 0 to 1, tiltX and tiltY range from -90 to 90 degrees, and twist ranges from 0 to 359 degrees.
- Pointer event types mirror mouse events: pointerdown, pointermove, pointerup, pointerover, pointerout, pointerenter and pointerleave, plus pointercancel, pointerrawupdate, gotpointercapture and lostpointercapture.
- The pointercancel event fires when the browser decides a pointer will produce no more events, for example when it treats the gesture as a pan or zoom.
- PointerEvent isPrimary marks the main pointer of each type; a mouse is always primary, and a touch is primary if no other touch was active when it started.
- Pointer capture with setPointerCapture(pointerId) retargets all later events for that pointer to one element, so a drag keeps working when the finger leaves the element; it is released automatically after pointerup or pointercancel.
- While pointer capture is set, pointerover, pointerenter, pointerleave and pointerout do not fire; call setPointerCapture only after moving the element in the DOM.
- The CSS touch-action property controls native touch behaviour: none disables browser panning and zooming on the element, pan-x or pan-y allow only one scroll axis, and manipulation allows only scrolling and zooming.
- Navigator.maxTouchPoints gives the maximum number of simultaneous touch points the device supports.
- For pointer buttons, buttons value 1 means left mouse, touch contact or pen contact, 2 means right mouse or pen barrel button, and 4 means middle mouse.
- Browsers may still fire compatibility mouse events after pointer events; cancelling pointerdown can prevent some of them, but never mouseover, mouseout, mouseenter or mouseleave.
- MDN pointer event best practices: keep handlers light, attach them to the specific target element rather than the whole document, and make targets large enough for a fingertip.

## How to apply it here
- Put touch-action: none on a game canvas and handle pointerdown, pointermove and pointerup instead of separate mouse and touch code.
- Call setPointerCapture in pointerdown for drag, swipe or orbit controls so the gesture does not break at the canvas edge.
- Store pointer state in pointer handlers and read it in the fixed-step update, rather than moving game objects inside the handler.
