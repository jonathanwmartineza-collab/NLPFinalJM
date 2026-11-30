# CSS transitions: properties, events and display animations

- Source: Using CSS transitions — https://developer.mozilla.org/docs/Web/CSS/CSS_Transitions/Using_CSS_transitions (accessed 2026-11-30)
- Publisher: Mozilla (MDN Web Docs)
- Licence: unconfirmed · Copy in repo: link only

Why this matters for motion-designer: CSS transitions are the lightest technique in the studio's motion toolbox, so hover, press, toggle and open/close states should start here before keyframes or JavaScript.

## Key facts
- A CSS transition makes a property change over a period of time instead of instantly; the browser draws the in-between states itself, which is why MDN calls them implicit transitions.
- The CSS transition sub-properties are transition-property (which properties animate), transition-duration, transition-timing-function (the easing) and transition-delay (wait between the property change and the start of the transition).
- Only properties named in transition-property animate during a CSS transition; changes to every other property happen instantly.
- The CSS transition shorthand order is property, duration, timing function, delay; MDN recommends the shorthand because it keeps the parameters from getting out of sync.
- When a CSS transition duration list is shorter than the transition-property list, the durations repeat (two durations for four properties become 3s, 5s, 3s, 5s); a longer list is truncated to match.
- MDN warns against transitioning from or to the value auto: the specification advises against it, browsers differ (Gecko follows the spec, WebKit is less strict), and results can be unpredictable.
- Transitioning display or content-visibility needs transition-behavior: allow-discrete; these discrete properties normally flip halfway, but to or from display: none the element stays visible for the whole transition.
- The @starting-style rule supplies starting values for an element's first style update, because CSS transitions do not run on first style updates, including a change from display: none to a visible value.
- A CSS transition applied right after appendChild() or after removing display: none can be treated as if the start state never happened; MDN suggests a setTimeout() of a few milliseconds before changing the property.
- The transitionrun event fires before any transition-delay, transitionstart fires after the delay, and transitionend fires when the CSS transition completes.
- The transitionend event's elapsedTime gives the seconds the transition ran and is not affected by transition-delay; propertyName names the finished property.
- The transitionend event does not fire if the transition is aborted, for example when the element becomes display: none or the animating property changes again mid-transition.

## How to apply it here
- List properties explicitly (transform, opacity) rather than using transition: all, so layout properties never animate by accident.
- For modals, menus and toasts that enter from display: none, pair transition-behavior: allow-discrete with @starting-style instead of JavaScript timeouts where browser support allows.
- Never rely on transitionend alone to clean up state (focus, removing nodes): add a fallback, because an aborted transition never fires it.
- Keep durations and easings as custom-property tokens so the reduced-motion block can shorten them in one place.
