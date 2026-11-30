# React: choosing the state structure

- Source: Choosing the State Structure (React Learn) — https://react.dev/learn/choosing-the-state-structure (accessed 2026-11-30)
- Publisher: React (react.dev, LF Projects)
- Licence: CC-BY-4.0 · Copy in repo: link only

Why this matters for frontend-engineer: most "the UI shows the wrong thing" bugs in forms, toggles and lists come from redundant or contradictory state; React's own five principles give a checklist for designing state before writing components.

## Key facts
- React's state-structure goal is state that is easy to update without introducing mistakes; the page compares removing redundant and duplicate state to database normalization.
- React state principle 1, group related state: if two or more state variables always update together, such as x and y, merge them into one state variable like position.
- When React state is an object, setting one field alone drops the others: setPosition({ x: 100 }) loses y, so spread the old object first or split into separate state variables.
- React state principle 2, avoid contradictions: two booleans like isSending and isSent can both become true, so replace them with one status variable with values such as 'typing', 'sending' and 'sent'.
- Constants derived from a React status variable, such as const isSent = status === 'sent', are fine because they are not state.
- React state principle 3, avoid redundant state: if a value like fullName can be computed from props or other state during render, compute it instead of storing it.
- Mirroring a prop in React state, as in useState(messageColor), ignores later prop changes because state is only initialised on the first render; use the prop directly.
- Copying a prop into React state is acceptable only when updates should be ignored on purpose, and the convention is to name that prop with an initial or default prefix, such as initialColor.
- React state principle 4, avoid duplication: for selection UIs keep the selected item's ID or index in state and look up the object during render, not a copy of the object.
- React state principle 5, avoid deeply nested state: flatten (normalise) trees into a lookup table keyed by ID where each item lists its child IDs, so a delete touches only the parent and the table.
- In a flattened React state table, also remove deleted items and their children to save memory; the page uses Immer to make such updates shorter.
- Ephemeral UI state such as whether an item is hovered can live in the child component instead of the parent.

## How to apply it here
- Model every async panel with one status value (idle, loading, empty, error, success) rather than several booleans, so impossible states cannot occur.
- Review state for anything derivable (filtered lists, counts, labels) and compute it in render.
- For lists with selection, store IDs; for nested data such as trees, normalise before building the UI.
