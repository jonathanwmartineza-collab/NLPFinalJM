# Writing step-by-step procedures (Google style)

- Source: Procedures | Google developer documentation style guide — https://developers.google.com/style/procedures (accessed 2026-11-30)
- Publisher: Google (Google for Developers)
- Licence: CC-BY-4.0 · Copy in repo: link only

Why this matters for technical-writer: setup guides and READMEs live or die by their numbered steps. Google's procedure rules give concrete, checkable patterns for intros, step order, optional steps and results, so a beginner can follow a guide on the first read.

## Key facts
- Google style defines a procedure as a sequence of numbered steps for accomplishing a task; other lists follow separate list rules.
- Google style says to introduce a procedure with a sentence that adds context beyond the heading, and to skip the intro if it would only repeat the heading.
- A procedure intro in Google style ends with a colon if the steps follow immediately, or a period if a note sits between the intro and the steps; never end it with a partial sentence that the steps complete.
- A single-step procedure in Google style can be written as an ordinary sentence or as one bullet under its own introductory sentence.
- In Google style numbered procedures, sub-steps use lowercase letters and sub-sub-steps use lowercase Roman numerals.
- For a complex step, Google style orders the parts as: the action, the command, placeholder explanations, more detail, the command output, then the result in a separate paragraph.
- Google style uses one step per action, but allows sequential menu choices in one step with angle brackets, such as File > New > Document.
- When a task can be done several ways, Google style documents one accessible way, preferring a keyboard-only route, the shortest route and the language most readers know.
- Google style marks an optional step by starting it with "Optional:" followed by the step, not "(Optional)".
- Google style puts the location (the tool or page) before the action, and the goal of a step before the action, as in "To start a new document, click…".
- In Google style, a step states the action first and its result or justification second, in the same paragraph.
- Google style says each procedural step should open its first sentence with an imperative verb, use complete sentences and keep parallel structure.
- Google style bans directional words such as "above", "below" or "right-hand side" in steps, because they fail for accessibility and localisation.
- Google style procedures avoid "please", avoid introducing code with "run the following command", include "press Enter" inside the step that needs it, and leave out keyboard shortcuts.

## How to apply it here
- Start every setup guide with a "Before you begin" list of what the reader needs, then number the steps with one action each.
- After key steps, add a short "You should see…" line so a beginner can check that the step worked.
- Replace "run the following command" with what the command does, for example "Install the dependencies:".
