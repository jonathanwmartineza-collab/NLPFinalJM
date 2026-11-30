# Gamepad API: connecting and polling game controllers

- Source: Using the Gamepad API - Web APIs | MDN — https://developer.mozilla.org/en-US/docs/Web/API/Gamepad_API/Using_the_Gamepad_API (accessed 2026-11-30)
- Publisher: Mozilla (MDN Web Docs)
- Licence: CC-BY-SA-2.5 (prose; code samples CC0-1.0) · Copy in repo: link only

Why this matters for creative-technologist: desktop browser games are expected to support controllers; the Gamepad API is poll-based, so it must be read inside the game loop with the right normalised values.

## Key facts
- The Gamepad API adds gamepadconnected and gamepaddisconnected events on window, a Gamepad object, and navigator.getGamepads() to list gamepads known to the page; it has been Baseline widely available since March 2017.
- The gamepadconnected event fires on the focused page when a controller is connected; if the controller was already connected at page load, the event fires when the user presses a button or moves an axis.
- In Firefox, gamepads are only exposed after the user interacts with one while the page is visible, which reduces fingerprinting.
- The gamepaddisconnected event fires on the focused window only if the page had already received data for that gamepad.
- Gamepad index is unique per connected device and is the position in the array returned by navigator.getGamepads(); after a disconnect, a newly connected device may reuse an old index.
- MDN advises polling navigator.getGamepads() every frame (for example inside requestAnimationFrame) and reading the latest object for a known index, instead of keeping a long-lived Gamepad reference from an event.
- Gamepad mapping is the string "standard" when the browser could remap the controller to the W3C standard gamepad layout, which is currently the only known layout.
- Gamepad buttons is an array of GamepadButton objects, each with a boolean pressed and an analog value from 0.0 (not pressed) to 1.0 (fully pressed), which covers analog triggers.
- Gamepad axes is an array of floating-point values from -1.0 to 1.0 for analog sticks and other axis controls.
- Gamepad id is a loosely specified string; in Firefox it holds the USB vendor id, product id and driver name separated by dashes.
- Gamepad timestamp is a DOMHighResTimeStamp of the last data update and increases monotonically, but MDN notes Firefox does not currently support it.
- Gamepad vibrationActuator is supported in Chrome 68+ and Safari 16.4+ but not in Firefox, according to the page's compatibility table.

## How to apply it here
- Read navigator.getGamepads() once at the start of each update, map buttons and axes into the same input state that keyboard and touch fill, then run the fixed-step simulation.
- Add a small dead zone around 0 on stick axes so worn sticks do not cause drift, and show a "controller connected" message on gamepadconnected.
- Treat rumble as optional because vibrationActuator is missing in some browsers.
