# WCAG 2.3.1 Three Flashes or Below Threshold: the numbers

- Source: Understanding SC 2.3.1 Three Flashes or Below Threshold — https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html (accessed 2026-11-30)
- Publisher: W3C Web Accessibility Initiative (WAI)
- Licence: W3C Document License 2023 (no SPDX id; publisher's terms) · Copy in repo: link only

Why this matters for motion-designer: flashing success ticks, blinking alerts, strobing hero videos and glitch effects can trigger seizures, and this Level A rule is the hard limit no brand request can override.

## Key facts
- WCAG 2.2 SC 2.3.1 Three Flashes or Below Threshold is Level A: a web page must not contain anything that flashes more than three times in any one-second period, unless the flashes stay below the general flash and red flash thresholds.
- WCAG SC 2.3.1 applies to all content on the page, even content not used to meet other criteria, under Conformance Requirement 5 (Non-Interference).
- The intent of WCAG SC 2.3.1 is to let people with photosensitive seizure disorders use all content without content triggering seizures; red flashing is treated specially because people are more sensitive to it.
- WCAG SC 2.3.1 replaced the stricter WCAG 1.0 rule, which banned any flashing between 3 and 50 Hz.
- A general flash in WCAG is a pair of opposing relative luminance changes of 10% or more of the maximum relative luminance (1.0), where the darker image is below 0.80.
- A red flash in WCAG 2.2 is any pair of opposing transitions involving a saturated red, where saturated red means R/(R+G+B) of at least 0.8 and the chromaticity difference between states exceeds 0.2 in the CIE 1976 UCS diagram.
- WCAG SC 2.3.1 also passes when the combined area of concurrent flashes is no more than 0.006 steradians within any 10-degree visual field, which is 25% of that field at typical viewing distance.
- The WCAG flash area estimate uses a 1024 by 768 reference screen where a 341 by 256 pixel block (87,296 CSS pixels) represents a 10-degree field, assuming a 15 to 17 inch screen viewed from about 22 to 26 inches.
- WCAG SC 2.3.1 says content should be analysed at the largest scale a user may view it and at standard zoom, and looping clips should be analysed while looping.
- Fine, balanced patterns such as white noise or a checkerboard with squares smaller than 0.1 degree do not violate the WCAG flash thresholds.
- Sufficient techniques for WCAG SC 2.3.1 are G19 (no component flashes more than three times in any one-second period), G176 (keep the flashing area small enough) and G15 (use a tool to check the thresholds).
- The Understanding page lists the Photosensitive Epilepsy Analysis Tool (PEAT) and the Harding FPA website as analysis tools, and says no tool is needed if flashing stays at three per second or fewer.

## How to apply it here
- Design every blink, pulse and attention effect to repeat no more than three times per second (G19), so no measurement is ever needed.
- Avoid saturated red flashes entirely, since the red threshold is stricter than the general one.
- Users who zoom or sit close can be affected by areas that pass, so keep any flashing area small and brief, and off under prefers-reduced-motion.
