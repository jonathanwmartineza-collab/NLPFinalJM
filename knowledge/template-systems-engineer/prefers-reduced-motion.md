# Respecting prefers-reduced-motion in generated pages

- Source: prefers-reduced-motion CSS media feature — https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion (accessed 2026-11-30)
- Publisher: Mozilla (MDN Web Docs)
- Licence: unconfirmed (no licence text in the page content read; MDN footer links to its source repository) · Copy in repo: link only

Why this matters for template-systems-engineer: the block library promises that motion respects the visitor's settings. This media feature is the switch, and knowing where users turn it on helps when testing.

## Key facts
- The prefers-reduced-motion CSS media feature detects whether the user has turned on a device setting to minimise non-essential motion.
- prefers-reduced-motion has two values: no-preference, which evaluates as false, and reduce, which evaluates as true.
- Writing @media (prefers-reduced-motion) with no value is the same as @media (prefers-reduced-motion: reduce).
- A reduce preference means the user wants an interface that removes, reduces or replaces motion-based animation.
- MDN warns that animation can cause discomfort for people with vestibular motion disorders, and that scaling or panning large objects can trigger symptoms.
- MDN's example replaces a scaling pulse animation with a gentle opacity dissolve inside @media (prefers-reduced-motion: reduce), showing that reduced motion can mean calmer motion rather than none.
- On Windows 11 the reduced-motion setting is Settings, Accessibility, Visual Effects, Animation Effects; on Windows 10 it is Settings, Ease of Access, Display, Show animations in Windows.
- On macOS up to 15 the setting is System Settings, Accessibility, Display, Reduce motion; from macOS Tahoe onwards it is under Accessibility, Motion, Reduce motion.
- On iOS the reduced-motion setting is under Settings, Accessibility, Motion; on Android 9 and later it is Settings, Accessibility, Remove animations.
- In Firefox, a number preference named ui.prefersReducedMotion in about:config forces the value: 0 for full animation, 1 for reduced motion, taking effect immediately.
- prefers-reduced-motion is Baseline "widely available" and has worked across browsers since January 2020.
- prefers-reduced-motion is defined in CSS Media Queries Level 5, and a related client hint header is Sec-CH-Prefers-Reduced-Motion.

## How to apply it here
- Wrap every transition, scroll animation and smooth scrolling in the generated stylesheet so a reduce preference turns them off or swaps them for a simple fade.
- Keep content fully usable with no animation at all, so the reduced-motion path is never a broken page.
