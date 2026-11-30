# @property: typed, registered custom properties for tokens

- Source: @property CSS at-rule — https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@property (accessed 2026-11-30)
- Publisher: MDN Web Docs (Mozilla)
- Licence: CC-BY-SA-2.5 (prose; code samples CC0-1.0) · Copy in repo: link only

Why this matters for design-systems-lead: plain custom properties accept any value and cannot be animated smoothly. Registering a token with @property adds type checking, a safe default and control over inheritance, which makes tokens sturdier and animatable.

## Key facts
- The CSS @property at-rule registers a custom property with type checking, a default value and an inheritance setting, without any JavaScript.
- The @property at-rule is equivalent to calling the JavaScript method CSS.registerProperty() with the same parameters; if both register the same name, the JavaScript registration wins.
- The @property rule has three descriptors: syntax (allowed value types, as a quoted string), inherits (a boolean) and initial-value (the starting value).
- An @property rule is invalid and ignored if either the syntax or the inherits descriptor is missing.
- The @property initial-value descriptor is optional only when syntax is the universal "*"; for any other syntax, omitting initial-value makes the whole rule invalid.
- An @property initial-value must be computationally independent: 10px and 2in are valid, but 3em is not, because em depends on the parent's font size.
- The @property syntax string accepts data type names such as color, length, number, percentage, angle and time, the multipliers + (space-separated list) and # (comma-separated list), and | for alternatives.
- If several valid @property rules use the same name, the last one in stylesheet order wins; unknown descriptors are ignored without invalidating the rule.
- A custom property registered with @property and syntax "<percentage>" can be animated in @keyframes, which MDN demonstrates by animating a gradient stop to build a progress bar.
- The @property at-rule is Baseline 2024, newly available since July 2024 (Chrome 85, Firefox 128, Safari 16.4), and is part of the CSS Houdini Properties and Values API Level 1.
- Custom property names used with @property are dashed identifiers that start with two dashes and are case-sensitive.

## How to apply it here
- Register colour tokens that animate (for example a focus-ring or progress colour) with syntax "<color>", inherits true and a safe initial-value, so an invalid override falls back instead of breaking the component.
- Register spacing and duration tokens as "<length>" or "<time>" only where animation or type safety is needed; leave the rest as plain custom properties to keep the stylesheet simple.
- Because support only became Baseline in July 2024, keep components working when @property is ignored by older browsers.
