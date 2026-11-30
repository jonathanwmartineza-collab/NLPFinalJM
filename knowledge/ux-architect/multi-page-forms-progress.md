# Multi-page forms: steps, progress and time limits

- Source: Multi-page Forms (Forms Tutorial) — https://www.w3.org/WAI/tutorials/forms/multi-page/ (accessed 2026-11-30)
- Publisher: W3C Web Accessibility Initiative (Education and Outreach Working Group); page status "Updated 27 July 2019"
- Licence: W3C permissive licence rules for WAI material, as stated in the page footer · Copy in repo: link only

Why this matters for ux-architect: multi-step sign-up, checkout and onboarding flows need a consistent way to show progress and handle time limits. This W3C tutorial gives the accessible structure for each step.

## Key facts
- The W3C multi-page forms tutorial says long forms should, where possible, be split into a series of logical steps, which makes them less daunting, especially for less experienced users and people with cognitive disabilities.
- Multi-page form steps should group controls by topic; the W3C example of an online shop separates shipping and payment information.
- The W3C tutorial says overall form instructions should be repeated on every page of a multi-page form.
- Optional steps in a multi-page form should be easy to recognise, for example by saying so in the main heading, and there should be a way to skip them.
- Where possible, the first step of a multi-page form should say how many steps follow, and every step should show the person's progress.
- The W3C tutorial puts progress at the start of the page title, before the step name or any error notice, because screen reader users hear the title first; for example "Step 2 of 4: Shipping Address – Complete Purchase – (shop name)".
- The W3C tutorial repeats progress in the visible main heading, for example "Shipping Address (Step 2 of 4)".
- A step-by-step indicator in the W3C tutorial is an ordered list with one item per step, using visually hidden text such as "Completed:" and "Current:" to convey each step's status.
- The W3C tutorial suggests linking completed steps so people can review them, and saving data already entered in the current step when someone navigates back.
- The HTML progress element suits multi-page forms whose number of steps depends on answers, such as a survey that skips questions.
- The W3C tutorial warns that browser-rendered progress bars may animate, which can conflict with WCAG 2.2.2 Pause, Stop, Hide for animations lasting more than 5 seconds.
- The W3C multi-page forms tutorial says not to set a time limit for completing a form if possible; if one is required, people must be able to adjust or extend it (WCAG 2.2.1 Timing Adjustable, Level A).
- Time-limit techniques listed by W3C include letting people set the limit to 10 times the default (G180), turn the limit off (G198), extend it (SCR1), and get a warning before it expires (SCR16).

## How to apply it here
- Put "Step X of Y" in both the page title and the h1 of every step in a flow spec.
- Specify what is saved when someone jumps back to an earlier step.
- If a flow has a session timeout, add a "warn before expiry, allow extend" state to the state inventory.
