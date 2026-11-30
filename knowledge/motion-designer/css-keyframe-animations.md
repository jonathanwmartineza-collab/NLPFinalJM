# CSS keyframe animations: @keyframes, animation properties and events

- Source: Using CSS animations — https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_animations/Using_CSS_animations (accessed 2026-11-30)
- Publisher: Mozilla (MDN Web Docs)
- Licence: unconfirmed (no licence line in the page content read) · Copy in repo: link only

Why this matters for motion-designer: keyframes are the next technique after transitions for loops, multi-step success animations and entrance sequences, and the agent must know their properties, defaults behaviour and events to spec them correctly.

## Key facts
- MDN lists three advantages of CSS animations over script-driven animation: simple animations need no JavaScript, they run well under moderate system load because the engine can skip frames, and the browser can optimise, for example updating hidden tabs less often.
- In CSS animations, the animation property and its sub-properties control timing and sequence only; what the element looks like at each step is defined by an @keyframes rule.
- The CSS animation sub-properties are animation-composition, animation-delay, animation-direction, animation-duration, animation-fill-mode, animation-iteration-count, animation-name, animation-play-state, animation-timeline and animation-timing-function.
- The CSS property animation-composition sets how several animations on the same property combine, and it is not part of the animation shorthand.
- The CSS property animation-play-state sets whether a keyframe animation is running or paused, which makes it a direct way to build a pause control for looping motion.
- With animation-fill-mode: forwards, animated properties behave as if listed in will-change, and a stacking context created during the animation stays after it ends.
- In @keyframes, 0% marks the start and 100% the end, with from and to as aliases; if 0% or 100% is missing, the browser uses the element's computed values for that end.
- Several @keyframes percentages can share one rule, for example 25%, 75% { scale: 100%; }.
- The CSS animation shorthand can be written as animation: 3s infinite alternate slide-in, standing for duration, iteration count, direction and name.
- When a CSS animation longhand has fewer comma-separated values than animation-name, the list cycles from the start (two durations for three animations give the third animation the first duration); extra values are ignored.
- CSS animations fire animationstart when they begin, animationiteration at the start of each new loop and animationend when they finish; after the final loop, animationend is sent instead of animationiteration.
- The AnimationEvent object carries the event type, the animation name and elapsedTime; MDN's example shows these times land close to, but not exactly on, the expected values.
- CSS keyframe animations of display and content-visibility flip at 50% of the duration, except to or from display: none, where the visible value applies for the whole animation.
- MDN notes that transform properties do not affect non-replaced inline content, so its example sets a span to display: inline-block before animating it.

## How to apply it here
- Use @keyframes only when a motion needs more than two states or a loop; plain state changes stay as transitions.
- Give every looping keyframe animation a defined end (a finite iteration count, or a class removed when the state ends) and a paused or removed variant under prefers-reduced-motion.
- Do not trust animationend timing to the millisecond; drive state from the app logic and let the animation follow.
