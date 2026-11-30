# Web Animations API: animating and controlling playback from JavaScript

- Source: Using the Web Animations API — https://developer.mozilla.org/docs/Web/API/Web_Animations_API/Using_the_Web_Animations_API (accessed 2026-11-30)
- Publisher: Mozilla (MDN Web Docs)
- Licence: Creative Commons licence, as stated in the MDN page footer (version not named on the page) · Copy in repo: link only

Why this matters for motion-designer: when a motion needs values set at run time, pausing, reversing or a shared slow-down for accessibility, the Web Animations API is the next step up from CSS transitions and keyframes before any library.

## Key facts
- The Web Animations API lets JavaScript build animations and control their playback; MDN says it underlies CSS Animations and CSS Transitions and is among the most performant ways to animate without requestAnimationFrame() workarounds.
- In the Web Animations API, element.animate(keyframes, options) runs immediately; passing a single number as options sets only the duration in milliseconds, with one iteration.
- Web Animations API keyframes are an array of objects; position is set with an offset from 0 to 1 instead of CSS percentages, and keyframes without offsets are spaced evenly.
- The Web Animations API expects at least two keyframes; with one keyframe some browsers may throw a NotSupportedError DOMException.
- Web Animations API durations are in milliseconds (duration: 3000) where CSS uses seconds (3s), and endless looping is iterations: Infinity rather than the CSS keyword infinite.
- The Web Animations API option is called easing and defaults to linear, while the CSS animation timing function defaults to ease; easing accepts strings such as "ease-in-out" or "steps(7, end)".
- A Web Animations API Animation object offers play(), pause(), reverse(), finish(), cancel(), updatePlaybackRate(), persist() and commitStyles().
- MDN recommends updatePlaybackRate() over setting playbackRate directly, because direct assignment does not update smoothly; a negative playbackRate runs the animation backwards.
- In the Web Animations API, currentTime sets the playhead in milliseconds, and effect.getComputedTiming() returns timing details such as duration and activeDuration.
- The Web Animations API finished promise resolves when an animation finishes and rejects if it is cancelled; the finish, cancel and remove events also fire.
- document.getAnimations() returns every animation on the page; MDN's example halves all playback rates with updatePlaybackRate() to help users with vestibular disorders.
- MDN advises against using fill: forwards to keep an animation's end state forever, because the animation keeps using resources and its styles outrank specified styles; commitStyles() writes the final values into the style attribute instead.
- Browsers automatically remove a finished, filling Web Animations API animation when its effects are fully overridden by another such animation; persist() prevents that removal.

## How to apply it here
- Use the Web Animations API for interruptible or reversible motion (a drawer the user can close mid-animation) rather than chaining CSS classes.
- Set easing explicitly on every element.animate() call, since its linear default differs from CSS.
- Check prefers-reduced-motion in JavaScript before calling element.animate(), and finish or cancel looping animations when their state ends.
