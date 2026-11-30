# Response time limits: 0.1 s, 1 s and 10 s, and progress feedback

- Source: Response Times: The 3 Important Limits — https://www.nngroup.com/articles/response-times-3-important-limits/ (accessed 2026-11-30)
- Publisher: Nielsen Norman Group (excerpt from the 1993 book Usability Engineering, updated 2014)
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for motion-designer: loading states, spinners and progress bars are motion decisions, and these three limits say which kind of waiting feedback a delay needs.

## Key facts
- The 0.1 second response limit is about where users feel the system reacts instantly; below it no special feedback is needed beyond showing the result, and the 2014 update links it to the feeling of directly manipulating objects.
- The 1.0 second response limit is about where the user's flow of thought stays uninterrupted, although the user notices the delay; delays between 0.1 and 1.0 second need no special feedback.
- The 2014 update to the response time limits says delays of 0.2 to 1.0 second make users feel the computer is working, and delays over 1 second should show that work is happening.
- The 10 second response limit is about the limit for keeping attention on the task; longer delays need feedback on when the computer expects to finish.
- The 2014 update says anything slower than 10 seconds needs a percent-done indicator and a clearly signposted way to interrupt the operation.
- Delays over 10 seconds are acceptable only at natural breaks, such as switching tasks, because users must reorient themselves afterwards.
- The response time article's rule of thumb is a percent-done progress indicator for operations that take more than about 10 seconds.
- Percent-done indicators reassure users the system has not crashed, show roughly how long to wait so users can do something else, and give them something to look at, which makes waiting less painful.
- A graphic progress bar is preferred over stating remaining time in numbers alone.
- When total work is unknown, the article advises showing progress in absolute terms, such as naming each item as it is processed; a generic spinning indicator is the last resort that only shows the system is working.
- For operations of 2 to 10 seconds, a full percent-done indicator may be excessive and break display inertia (screen elements changing too fast to follow), so less conspicuous feedback fits better.
- The response time article notes that computers can also respond too fast for users to follow, so animations should be timed to a real-time clock rather than to processing speed.
- The three response time limits trace back to research published in 1968 and 1991, and the 2014 update says the guidelines had held for 46 years.

## How to apply it here
- Show nothing extra for actions under about 0.1 s; delay any spinner so quick responses never flash one.
- For one to ten second waits (a chat reply being generated), use a calm, low-key indicator with status text rather than a busy animation.
- For long waits such as a large model download, use a determinate progress bar with a percentage and a way to cancel.
