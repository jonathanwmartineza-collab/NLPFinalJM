# Typography guidance from Apple's Human Interface Guidelines: sizes, weights, hierarchy, Dynamic Type

- Source: Typography (Human Interface Guidelines) — https://developer.apple.com/design/human-interface-guidelines/typography (accessed 2026-11-30)
- Publisher: Apple Inc. (Apple Developer)
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for ui-designer: when a visitor wants type that feels premium but stays readable, platform guidance gives tested default and minimum sizes, weight advice and a reference type hierarchy that also transfers well to web and app screens.

## Key facts
- Apple HIG typography default and minimum text sizes: iOS and iPadOS 17 pt default and 11 pt minimum; macOS 13 pt and 10 pt; tvOS 29 pt and 23 pt; visionOS 17 pt and 12 pt; watchOS 16 pt and 12 pt.
- Apple HIG typography thin fonts: font weight affects legibility, so a custom font with a thin weight should be set larger than the recommended sizes.
- Apple HIG typography weights: avoid light weights in general; with system fonts prefer Regular, Medium, Semibold or Bold, and avoid Ultralight, Thin and Light, especially at small sizes.
- Apple HIG typography hierarchy: adjust weight, size and colour to emphasise important information, and keep the relative hierarchy intact when people change text size.
- Apple HIG typography typeface count: minimise the number of typefaces, because mixing too many obscures hierarchy, hurts readability and makes an interface feel inconsistent or poorly designed.
- Apple HIG typography system families: San Francisco (SF) is the sans serif family with variants such as SF Pro, SF Compact and SF Mono, and New York (NY) is a serif family designed to pair with SF; both ship as variable fonts.
- Apple HIG typography text styles: a text style combines weight, point size and leading; at the default Large size on iOS, Large Title is 34 pt with 41 pt leading, Title 1 is 28/34, Title 2 is 22/28, Title 3 is 20/25.
- Apple HIG typography body sizes: at the default iOS Large size, Headline is Semibold 17 pt and Body is Regular 17 pt, both with 22 pt leading; Callout is 16/21, Subhead 15/20, Footnote 13/18, Caption 1 12/16 and Caption 2 11/13.
- Apple HIG typography leading: loose leading helps readers keep their place in wide columns or long passages, while tight leading fits text into constrained rows, but avoid tight leading for three or more lines.
- Apple HIG typography emphasis: emphasised variants of text styles use medium, semibold, bold or heavy weights to add another level of hierarchy.
- Apple HIG typography Dynamic Type: layouts must adapt to every text size, keep truncation to a minimum at large sizes, and keep primary elements near the top regardless of size.
- Apple HIG typography large sizes: at large text sizes, consider stacking text above secondary items like glyphs and timestamps, and reduce the number of columns to avoid truncation.
- Apple HIG typography icons: meaningful interface icons should grow as font size increases so they stay easy to see.
- Apple HIG typography custom fonts: custom fonts must stay legible at various distances and must support the same accessibility behaviours as system fonts, such as Dynamic Type and Bold Text.

## How to apply it here
- Treat about 16 to 17 px as the floor for body text on screens and avoid Thin or Light weights for anything under heading size.
- Use one or two families and build hierarchy from a small set of named text styles (display, title, headline, body, caption), each with fixed size and line height.
- Test layouts at the largest text setting the platform or browser allows, and switch multi-column text to one column when type grows.
