# Response-time limits and progress feedback

- Source: Response Times: The 3 Important Limits — https://www.nngroup.com/articles/response-times-3-important-limits/ (accessed 2026-11-30)
- Publisher: Nielsen Norman Group (first published 1 January 1993 as an excerpt from the book Usability Engineering; web-application section added 2014)
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for ux-architect: loading states are part of every state inventory. These three limits decide which feedback a loading state needs (none, a busy cue, or a progress bar with a way to cancel).

## Key facts
- The first response-time limit is 0.1 second: below it, people feel the system reacts instantly and no feedback beyond the result is needed.
- The 0.1-second limit is the threshold for direct manipulation in web apps, such as a selected table column highlighting; sorting a table should ideally finish within it.
- The second response-time limit is 1.0 second: delays between 0.1 and 1 second are noticed but people keep their flow of thought, and no special feedback is required.
- Beyond 1 second, the interface starts to feel sluggish and people lose their sense of flow, so the interface should show that the computer is working, for example with a busy cursor.
- The third response-time limit is 10 seconds: beyond it, people lose focus on the task and want to do something else while they wait.
- For waits over about 10 seconds, the response-time article recommends a percent-done progress indicator, which reassures people the system has not crashed and tells them roughly how long to wait.
- A graphic progress bar is preferred over a numeric time estimate alone, because the visual element makes the wait feel less frustrating.
- For operations of 2 to 10 seconds, a full percent-done indicator may be excessive; rapidly changing progress displays can distract (violating "display inertia"), so subtler feedback such as a busy cursor with a small, slowly changing counter is suggested.
- When the amount of work is unknown, the response-time article suggests showing running progress in absolute terms, such as listing each item as it is processed.
- A generic spinning indicator that shows the system is busy but not what it is doing is described as a last resort.
- Any operation slower than 10 seconds should include a clearly labelled way to interrupt it.
- After a long delay, people need to reorient when they return; delays over 10 seconds are acceptable mainly at natural breaks, such as when switching tasks.
- The response-time article warns that an interface can also be too fast, for example a list that scrolls too quickly to stop on the intended item, and says animations should be timed to a real-time clock, not processor speed.
- The response-time article argues the limits come from human perception, not technology, so web applications follow the same rules as any other software.

## How to apply it here
- For each loading state, estimate the wait and pick the feedback: none under 1 s, a subtle busy cue for 1–10 s, determinate progress plus Cancel over 10 s.
- For long one-off downloads (such as an in-browser model), show percent done and keep the rest of the page usable.
- Use running item lists when progress cannot be measured as a percentage.
