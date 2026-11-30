# Material motion tokens: durations, easing curves, springs and transition patterns

- Source: Motion (Material Components for Android theming docs) — https://raw.githubusercontent.com/material-components/material-components-android/master/docs/theming/Motion.md (accessed 2026-11-30)
- Publisher: Google (Material Components for Android project)
- Licence: unconfirmed (the page states none) · Copy in repo: link only

Why this matters for motion-designer: Material's token set is a published, numbered motion scale; it gives the agent concrete reference values when a visitor asks what durations, curves or transition pattern to use.

## Key facts
- Material motion duration tokens grow with the area or travel distance of an animation: motionDurationShort1 to Short4 are 50, 100, 150 and 200 ms.
- Material motion medium duration tokens motionDurationMedium1 to Medium4 are 250, 300, 350 and 400 ms.
- Material motion long duration tokens motionDurationLong1 to Long4 are 450, 500, 550 and 600 ms, and extra-long tokens ExtraLong1 to ExtraLong4 are 700, 800, 900 and 1000 ms.
- Material's standard easing is cubic-bezier(0.2, 0, 0, 1), used for utility-focused motion that starts and ends on screen.
- Material's standard decelerate easing is cubic-bezier(0, 0, 0, 1) for elements entering the screen, and standard accelerate easing is cubic-bezier(0.3, 0, 1, 1) for elements exiting it.
- Material's emphasized decelerate easing is cubic-bezier(0.05, 0.7, 0.1, 1) for entering, and emphasized accelerate easing is cubic-bezier(0.3, 0, 0.8, 0.15) for exiting; the full emphasized curve is a two-segment path rather than a single cubic-bezier.
- Material's linear easing token is cubic-bezier(0, 0, 1, 1), meant for simple, non-stylised motion.
- Material pairs easing with duration: easing sets how an object starts and stops moving, and duration sets the total time.
- Material spring tokens use damping and stiffness: fast spatial (0.9, 1400) for small components such as switches and buttons, default spatial (0.9, 700) for bottom sheets and navigation drawers, and slow spatial (0.9, 300) for full-screen animations.
- Material effects springs (for colour and opacity) use a damping ratio of 1 so the value never overshoots, for example a background's alpha never exceeding 100%.
- The Material container transform pattern connects a container such as a card, list item or search bar to the page it expands into, with default durations of 300 ms in and 250 ms out.
- The Material shared axis pattern (300 ms) is for elements with a spatial or navigational relationship along the X, Y or Z axis, such as onboarding steps, steppers or parent-child navigation.
- The Material fade through pattern (300 ms) is for elements with no strong relationship, such as bottom navigation destinations.
- The Material fade pattern is for dialogs, menus, snackbars and floating action buttons entering or leaving within the screen, at 150 ms in and 75 ms out with linear easing.

## How to apply it here
- Material's standard curve cubic-bezier(0.2, 0, 0, 1) matches the studio's standard easing token, so it can be cited when someone asks where that value comes from.
- Note that Material's exits are often half the entrance (fade 150 ms in, 75 ms out), faster than the studio's 20 to 30 percent rule; pick one rule per project and keep it consistent.
- Use springs with a damping ratio of 1 for opacity and colour so they never overshoot.
