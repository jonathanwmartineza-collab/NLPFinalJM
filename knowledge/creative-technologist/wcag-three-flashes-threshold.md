# WCAG 2.2 SC 2.3.1 Three Flashes or Below Threshold

- Source: Understanding Success Criterion 2.3.1: Three Flashes or Below Threshold | WAI | W3C — https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold (accessed 2026-11-30)
- Publisher: W3C Web Accessibility Initiative (WAI)
- Licence: W3C Software and Document License (WAI page footer's permissive licence) · Copy in repo: link only

Why this matters for creative-technologist: games, strobing effects, explosions and generative visuals can flash; flashing content can trigger seizures, and this Level A criterion sets the limits.

## Key facts
- WCAG 2.2 SC 2.3.1 Three Flashes or Below Threshold is a Level A criterion: a web page must not contain anything that flashes more than three times in any one-second period, unless the flash is below the general and red flash thresholds.
- WCAG 2.2 SC 2.3.1 applies to all content on the page, because content that fails it can stop someone using the whole page (Conformance Requirement 5, Non-Interference).
- The WCAG flash rule exists because people with photosensitive seizure disorders can have a seizure triggered by flashing at certain frequencies, and people are even more sensitive to red flashing.
- In WCAG, a general flash is a pair of opposing changes in relative luminance of 10% or more of maximum relative luminance, where the darker image's relative luminance is below 0.80.
- In WCAG 2.2, a red flash involves a saturated red: one transition is to or from a state where R/(R+G+B) is 0.8 or more, and the chromaticity difference between states exceeds 0.2 in the CIE 1976 UCS diagram.
- WCAG flashing passes the threshold test if the combined concurrent flashing area covers no more than 0.006 steradians, which is 25% of any 10-degree visual field at typical viewing distance.
- For WCAG flash testing, a 341 x 256 pixel rectangle at 1024 x 768 approximates a 10-degree field; in CSS pixels this is a flashing area of 87,296 CSS pixels.
- WCAG flash analysis should use the largest scale a user may view the content at; a video that can go full screen should be analysed at full screen, and short looping clips such as GIFs should be analysed while looping.
- WCAG treats a fine, balanced pattern such as white noise or a checkerboard with squares smaller than 0.1 degree as not violating the flash thresholds.
- WCAG separates blinking from flashing: blinking is a distraction that may run briefly if it stops, while flashing over three per second cannot be allowed even for one second, since a seizure can occur before a user could turn it off.
- WCAG notes that no testing tool is needed when content flashes three times or fewer in any one second, because such content passes automatically.
- WCAG lists sufficient techniques for SC 2.3.1: G19 (no component flashes more than three times per second), G176 (keep the flashing area small) and G15 (use a tool to check the flash thresholds).

## How to apply it here
- Cap screen-wide flashes, hit flashes and strobe effects at three per second in any game or visualiser, and keep any faster flicker to a small area of the screen.
- Avoid saturated red full-screen flashes for damage or alarm feedback; prefer a slow fade or a small, non-flashing indicator.
- Test a looping background effect while it loops and at full-screen size, not only in a small preview.
