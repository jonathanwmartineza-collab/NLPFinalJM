# Anatomy of a browser game main loop

- Source: Anatomy of a video game - Game development | MDN — https://developer.mozilla.org/en-US/docs/Games/Anatomy (accessed 2026-11-30)
- Publisher: Mozilla (MDN Web Docs)
- Licence: CC-BY-SA-2.5 (prose; code samples CC0-1.0) · Copy in repo: link only

Why this matters for creative-technologist: an endless-runner or arcade game lives or dies by its main loop; this page explains how to tie the loop to the browser's frames, budget time and separate updates from drawing.

## Key facts
- MDN describes every video game as a cycle: present a situation, accept input, interpret it as actions, and calculate a new situation, repeating until an end condition such as winning or quitting.
- A turn-based or puzzle game can advance its loop only on user input and sleep in between, while action games need a per-frame main loop.
- A browser game main loop should be built on window.requestAnimationFrame(), which runs a callback at a suitable time before the next repaint.
- MDN calls it best practice to schedule the next requestAnimationFrame at the start of the main loop function, so the browser gets the request in time even if the current frame misses its VSync window.
- A main loop is stopped with window.cancelAnimationFrame() and the ID returned by the latest requestAnimationFrame call, though MDN notes an if-statement that skips the next request is more common in practice.
- A game frame budget is about 16.5 milliseconds to keep up with a 60 Hz display, and the browser also needs part of that time for garbage collection and other per-frame tasks.
- Game timing should use High Resolution Time (performance.now() or the DOMHighResTimeStamp that requestAnimationFrame passes to its callback), not Date, which is imprecise and follows the system clock.
- Simple animations do not need a JavaScript main loop: CSS animations and other built-in browser tools can handle them, often GPU-accelerated.
- If a game cannot reach the display refresh rate, it can lower quality settings to stay inside the frame budget, while displays may run at 30, 75, 100, 120 or 144 frames per second.
- A fixed-timestep loop updates the simulation at a constant rate (MDN's example uses 50 ms ticks, which is 20 Hz) and draws as often as the device allows, so all players update game state at the same frequency.
- MDN's fixed-timestep main loop counts how many update ticks fit into the time since the last tick, runs that many updates, then renders once; a very large tick count signals the tab slept or the device cannot keep up.
- Running game updates on setInterval or setTimeout on the main thread uses processor time even when the tab is unfocused or minimised and competes with the main thread.
- A browser may slow or pause requestAnimationFrame when the user switches tabs, so a game must choose to treat the gap as a pause, simulate the missed time, or restore state from a server or peer.
- MDN warns that changing how a main loop handles time later is a debugging nightmare, so the timing model should be chosen early.

## How to apply it here
- For a phone endless-runner, use requestAnimationFrame with performance-based delta time, and treat a long gap after a tab switch as a pause instead of a huge physics jump.
- Pick a fixed-timestep update from the start if collision accuracy matters, and keep rendering separate from the simulation tick.
- Use CSS animation rather than a JavaScript loop for menus, title screens and simple decorative motion.
