# CSS easing functions: keywords, cubic-bezier(), steps() and linear()

- Source: <easing-function> CSS type — https://developer.mozilla.org/en-US/docs/Web/CSS/easing-function (accessed 2026-11-30)
- Publisher: Mozilla (MDN Web Docs)
- Licence: unconfirmed · Copy in repo: link only

Why this matters for motion-designer: easing carries the meaning of a motion (entering, leaving, moving), so the agent needs the exact curves behind each CSS keyword when it writes easing tokens.

## Key facts
- The CSS easing-function data type describes the rate at which a value changes and is used by the transition-timing-function and animation-timing-function properties.
- CSS easing functions come in three types: linear easing (linear or linear()), cubic Bézier easing (ease, ease-in, ease-out, ease-in-out or cubic-bezier()) and step easing (step-start, step-end or steps()).
- The CSS keyword ease equals cubic-bezier(0.25, 0.1, 0.25, 1): it starts slowly, accelerates sharply, then slows gradually.
- The CSS keyword ease-in equals cubic-bezier(0.42, 0, 1, 1): it starts slowly, speeds up and stops abruptly at the end.
- The CSS keyword ease-out equals cubic-bezier(0, 0, 0.58, 1): it starts abruptly and progressively slows toward the end.
- The CSS keyword ease-in-out equals cubic-bezier(0.42, 0, 0.58, 1): it behaves like ease-in at the start and ease-out at the end.
- The CSS keyword linear equals linear(0, 1) or cubic-bezier(0, 0, 1, 1) and moves at a constant rate with no acceleration.
- In CSS cubic-bezier(x1, y1, x2, y2), the four numbers are the coordinates of two control points; the formal syntax limits the x values to the range 0 to 1 while the y values are plain numbers.
- Because CSS cubic-bezier() y values are not limited to 0 to 1, a curve such as cubic-bezier(0.1, -0.6, 0.2, 0) can undershoot or overshoot, which is how a back-out or slight bounce is drawn without a library.
- The CSS steps() function takes an interval count and an optional step position: jump-start, jump-end, jump-none, jump-both, start or end; step-start equals steps(1, jump-start) and step-end equals steps(1, jump-end).
- The CSS linear() function joins several progress stops, each a number with up to two optional percentages, for example linear(0, 0.25 75%, 1); the keyword linear is read as linear(0, 1), and linear(0, 1) as linear(0 0%, 1 100%).
- MDN marks the CSS easing-function type Baseline widely available, available across browsers since July 2015, though some newer parts of the standard may not be in every browser.
- MDN's syntax for CSS easing reflects CSS Easing Functions Level 2, and its specification table lists CSS Easing Functions Level 1.

## How to apply it here
- Map motion meaning to curves: an ease-out family curve for things entering, an ease-in family curve for things leaving, ease-in-out for moves on screen, and linear only for spinners and progress.
- Store each curve as a custom property (for example --ease-enter) holding a cubic-bezier() value, so components never use raw keywords inconsistently.
- Reserve overshooting y values and steps() for playful or sprite effects, and give them a calm reduced-motion alternative.
