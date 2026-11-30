# React useDeferredValue for laggy search and typing

- Source: useDeferredValue (React reference) — https://react.dev/reference/react/useDeferredValue (accessed 2026-11-30)
- Publisher: React (react.dev, LF Projects)
- Licence: CC-BY-4.0 · Copy in repo: link only

Why this matters for frontend-engineer: "my app lags when I type in the search box" is a common request, and useDeferredValue is React's own tool for keeping an input responsive while a slow list or chart catches up.

## Key facts
- React useDeferredValue is a Hook that defers updating part of the UI; its signature is useDeferredValue(value, initialValue?) and it is called at the top level of a component.
- The useDeferredValue optional initialValue is used on the initial render; without initialValue, useDeferredValue does not defer the first render because there is no older value to show.
- On an update, useDeferredValue first re-renders with the old deferred value, then tries a background re-render with the new value; the background re-render is interruptible and restarts if the value changes again.
- useDeferredValue compares values with Object.is, so pass primitives or objects created outside render; a new object built during render changes every time and causes needless background re-renders.
- useDeferredValue has no fixed delay: on a fast device the deferred render is almost instant, and on a slow device the deferred part lags in proportion to the device's speed.
- The useDeferredValue slow-list fix only works if the slow child is wrapped in memo; without memo the child re-renders with the parent on every keystroke and the optimisation is lost.
- useDeferredValue does not make a slow component render faster; it only lowers the priority of that re-render so keystrokes are never blocked.
- Debouncing and throttling are blocking (they postpone work that still blocks a keystroke), while useDeferredValue rendering is interruptible; debouncing remains useful to cut network requests and can be combined with useDeferredValue.
- useDeferredValue does not by itself prevent extra network requests; each keystroke can still fetch, and only the display of results is deferred.
- With Suspense, a useDeferredValue background update that suspends does not show the fallback; the user keeps seeing the stale deferred value until the data loads.
- Inside a Transition, useDeferredValue always returns the new value and spawns no extra deferred render, because the update is already deferred.
- The useDeferredValue background render fires no Effects until it is committed to the screen.
- A stale indicator for useDeferredValue is to compare value and deferred value (query !== deferredQuery) and dim the old results, for example to opacity 0.5 with a short CSS transition delay.

## How to apply it here
- For a lagging search box, keep the input bound to the real state, pass the deferred value to a memo-wrapped results list, and dim the list while stale.
- Measure first: if the lag is network-bound, debounce the fetch; if it is render-bound, use useDeferredValue.
- Always say in the answer that memo on the slow child is required, because that is the most common reason the fix "does nothing".
