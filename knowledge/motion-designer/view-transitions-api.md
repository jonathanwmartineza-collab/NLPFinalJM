# View Transition API: state and page transitions in the browser

- Source: Using the View Transition API — https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API/Using (accessed 2026-11-30)
- Publisher: Mozilla (MDN Web Docs)
- Licence: Creative Commons licence, as stated in the MDN page footer (version not named on the page) · Copy in repo: link only

Why this matters for motion-designer: the View Transition API animates between two views (a route change or a list re-sort) without a library, and the studio method lists it as a feature-detected progressive enhancement.

## Key facts
- A same-document (single-page app) view transition starts by passing the DOM-updating function to document.startViewTransition(); element.startViewTransition() scopes the transition to one element.
- A cross-document (multi-page) view transition starts on navigation; both documents must be same-origin and both must opt in with the CSS rule @view-transition { navigation: auto; }.
- In a view transition the browser captures static snapshots of the old state, runs the update, captures live snapshots of the new state, then animates old to new; the default animation is a cross-fade of opacity from 1 to 0 for the old view and 0 to 1 for the new view.
- In a view transition, width and height changes get a smooth scale by default, and position and transform changes get a smooth movement.
- The view transition pseudo-element tree is ::view-transition at the root, then ::view-transition-group(name), ::view-transition-image-pair(name), and the pair ::view-transition-old(name) and ::view-transition-new(name).
- View transition timing is customised with CSS on the pseudo-elements, for example animation-duration on ::view-transition-group(root), or ::view-transition-group(*) to target every snapshot.
- The ViewTransition object has three promises: updateCallbackDone (the DOM update ran), ready (the pseudo-elements exist and animation is about to start) and finished (the new view is visible and interactive); waitUntil() can delay finished.
- Every rendered element's view-transition-name must be unique; duplicate names at the same moment make the ready promise reject and the view transition is skipped.
- The value view-transition-name: none gives an element no snapshot of its own, and match-element assigns unique names automatically.
- A view transition is skipped entirely if the page visibility state is hidden when document.startViewTransition() is called.
- For cross-document view transitions, the pageswap event fires as the old document is about to unload and pagereveal fires when the new document first renders; both expose a viewTransition property.
- MDN's feature-detection pattern checks whether document.startViewTransition exists and, if not, runs the DOM update with no animation.

## How to apply it here
- Always wrap view transitions in the feature check so unsupported browsers still get the instant update.
- Under prefers-reduced-motion: reduce, keep the default cross-fade or skip the transition, and drop slides, scales and circular reveals.
- Give shared elements (a card that becomes a detail header) one unique view-transition-name and clear it after the transition to avoid duplicates.
