# Knowledge index: frontend-engineer

Read this index first, then the notes that fit the task. Name the notes you used in your answer.

## Quick reference
- Semantic HTML first; ARIA only when needed.
- First-load JS ≤ 170 KB gzipped; no layout shift.
- Every async UI has loading, empty and error states.
- NLP final: own the /nlp page; every panel visibly labeled NLTK or spaCy; live box loads Pyodide only after a click, with loading, empty and error states.

## Notes
- [React: when you do and don't need an Effect](react-effects-and-derived-state.md): before adding useEffect, derived state, data fetching or a worker subscription
- [Vite features the front end relies on](vite-features-and-build.md): for TypeScript checks, CSS, asset imports, workers, CSP and build splitting
- [React useDeferredValue for laggy search and typing](react-usedeferredvalue-for-laggy-input.md): When typing or search input lags behind a slow list or chart in React.
- [React lazy: loading a component's code on first render](react-lazy-code-splitting.md): When splitting heavy components out of the first JS bundle with lazy and Suspense.
- [React: choosing the state structure](react-choosing-state-structure.md): When designing component state or fixing stale, contradictory UI state.
- [HTML form validation and the Constraint Validation API](html-form-validation-and-constraint-api.md): When building form validation with HTML attributes or the Constraint Validation API.
- [Accessible form error and success notifications](accessible-form-error-notifications.md): When writing accessible form error messages, summaries and success notices.
- [Fixing layout shift (CLS) in the front end](fixing-layout-shift-cls.md): When pages jump while loading or CLS is poor.
- [The HTML dialog element for modals and pop-ups](html-dialog-element.md): When building a modal or pop-up with the native dialog element.
- [CSS container size and style queries](css-container-queries.md): When a component must adapt to its container's size, not the viewport.
- [ARIA ground rules before using any widget pattern](aria-read-me-first-rules.md): Before adding ARIA roles or building a custom widget.
- [Web Workers: moving heavy work off the main thread](web-workers-off-main-thread.md): When moving heavy work or models off the main thread into a worker.
- [WCAG 2.2 AA essentials](../_shared/wcag-22-essentials.md)
- [Core Web Vitals and performance budgets](../_shared/core-web-vitals.md)
- [Design tokens and theming](../_shared/design-tokens-and-theming.md)
- [One-shot prompting](../_shared/one-shot-prompting.md)
- [NLP final architecture](../_shared/nlp-final-architecture.md)
- [This website: how to use the experts and where their answers come from](../_shared/this-site-how-answers-work.md): grounded answers, sources, getting started, troubleshooting.
- [This website: privacy note](../_shared/this-site-privacy.md): what stays on the device, what the site stores, the model download.
- [This website: the NLP Lab](../_shared/this-site-nlp-lab.md): what NLTK and spaCy do here and where each runs.
- [This website: the on-device AI models](../_shared/this-site-models.md): Quality and Lite tiers, sizes, licences.

Maintained by the knowledge-curator (source-notes skill). Last reviewed 2026-11-30.
