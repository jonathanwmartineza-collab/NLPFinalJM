# React lazy: loading a component's code on first render

- Source: lazy (React reference) — https://react.dev/reference/react/lazy (accessed 2026-11-30)
- Publisher: React (react.dev, LF Projects)
- Licence: CC-BY-4.0 · Copy in repo: link only

Why this matters for frontend-engineer: splitting heavy screens (editors, previews, labs) out of the first bundle is the main lever for keeping first-load JavaScript within budget, and React lazy with Suspense is the built-in way to do it.

## Key facts
- React lazy lets you defer loading a component's code until that component is rendered for the first time; the signature is const SomeComponent = lazy(load).
- The React lazy load argument is a function that takes no parameters and returns a Promise or other thenable (an object with a then method).
- The Promise from a React lazy load function must resolve to an object whose .default property is a valid React component type, such as a function, a memo component or a forwardRef component.
- React does not call the lazy load function until the first time the lazy component is rendered.
- React lazy caches both the returned Promise and its resolved value, so React never calls the load function more than once.
- If the React lazy Promise rejects, React throws the rejection reason so the nearest Error Boundary can handle it.
- While a React lazy component's code is still loading, rendering it suspends; wrap the lazy component or one of its parents in a Suspense boundary with a fallback to show a loading indicator.
- React lazy relies on dynamic import(), which may need support from the bundler or framework.
- A component loaded with React lazy must be the default export of its module.
- Declaring a React lazy component inside another component resets all of its state on every re-render; declare lazy components at the top level of the module instead.
- Once a React lazy component has loaded, showing it again comes from cache with no loading state.

## How to apply it here
- Split routes or panels that most visitors never open (a heavy lab, an editor, a chart) with lazy and a Suspense fallback that matches the final layout to avoid layout shift.
- Put an Error Boundary above each lazy boundary so a failed chunk download shows a retry message instead of a blank screen.
- Keep every lazy() call at module top level; if state keeps vanishing, check for a lazy() declared inside a component body first.
