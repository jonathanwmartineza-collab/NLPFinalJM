# Apple Human Interface Guidelines: Motion

- Source: Motion (Human Interface Guidelines) — https://developer.apple.com/design/human-interface-guidelines/motion.md (accessed 2026-11-30)
- Publisher: Apple Inc.
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for motion-designer: Apple's guidelines give a platform owner's view of when motion helps and when it harms, which backs up the studio rules on purposeful, optional and cancellable animation.

## Key facts
- Apple's Human Interface Guidelines say motion should be added purposefully, supporting the experience without overshadowing it; gratuitous or excessive animation can distract people and make them feel disconnected or physically uncomfortable.
- Apple's Human Interface Guidelines say to make motion optional and never the only way to communicate important information, supplementing visual feedback with alternatives such as haptics and audio.
- Apple's Human Interface Guidelines ask for realistic feedback motion that follows gestures and expectations: a view revealed by sliding down from the top should not be dismissed by sliding it sideways.
- Apple's Human Interface Guidelines ask for brief and precise feedback animations, which feel lightweight and often convey information better than prominent animation.
- Apple's Human Interface Guidelines advise generally avoiding added motion on UI interactions that happen frequently, so people do not spend extra attention on it every time.
- Apple's Human Interface Guidelines say to let people cancel motion and not make them wait for an animation to finish before acting, especially for an animation they see more than once.
- Apple's Human Interface Guidelines note that system components adjust their motion for accessibility settings and input methods; Liquid Glass responds more strongly to direct touch and more subtly to a trackpad.
- For games, Apple's Human Interface Guidelines say a consistent frame rate of 30 to 60 fps typically gives a smooth result, and suggest letting players trade visual quality for performance or battery life.
- For visionOS, Apple's Human Interface Guidelines advise avoiding motion at the edges of the field of view, because peripheral motion can make people feel that they or their surroundings are moving.
- For visionOS, Apple's Human Interface Guidelines suggest fading an object out and back in to relocate it when the movement itself communicates nothing useful.
- For visionOS, Apple's Human Interface Guidelines advise against sustained oscillation, especially at a frequency of around 0.2 Hz, to which people are very sensitive; keep the amplitude low if oscillation is needed.
- For visionOS, Apple's Human Interface Guidelines advise against letting people rotate a virtual world and suggest giving people a stationary frame of reference.
- Apple's Motion page change log records Liquid Glass guidance added on September 9, 2025 and game examples added on June 10, 2024.

## How to apply it here
- Treat a fade as the safe substitute when moving something across the screen adds no meaning, which also fits the reduced-motion variant.
- Skip decorative motion on high-frequency controls (every keystroke, every list row hover) and keep it for rarer, meaningful moments.
- Make every entrance and exit interruptible so input is never blocked while an animation runs.
