# Plurals and variables in UI strings: ICU MessageFormat

- Source: Formatting Messages (ICU User Guide) — https://unicode-org.github.io/icu/userguide/format_parse/messages/ (accessed 2026-11-30)
- Publisher: Unicode, Inc. (ICU project)
- Licence: Unicode, Inc. terms, as stated in the page footer ("© 2016 and later: Unicode, Inc. and others") · Copy in repo: link only

Why this matters for content-designer: the agent recommends ICU message format for plurals and warns against joining string fragments. This page is the primary reference for how ICU messages handle variables, plurals, select and apostrophes.

## Key facts
- ICU MessageFormat formats user-visible message patterns that contain placeholders for variable content such as names, numbers and dates.
- The ICU User Guide says a message should be written and translated as a single unit, so translators can reorder its parts to fit their language's grammar.
- ICU advises against concatenating message fragments, because translators cannot rearrange fragments that are glued together in code.
- ICU MessageFormat placeholders are written in curly braces, and an argument can carry formatting details; without them a default format is used.
- ICU predefined argument styles include short, medium, long and full for dates and times, and integer, currency and percent for numbers.
- ICU skeletons are written with a "::" prefix, are locale-independent, and are recommended when the predefined styles do not fit.
- The ICU plural argument selects a sub-message using the plural rules of the target language, which come from CLDR plural rules.
- Every ICU plural argument must include an "other" variant; explicit values such as "=0" and "=1" can be added for exact numbers.
- The ICU plural argument supports "offset:", which shifts the number, as in a message like "You and # other people" where the "#" shows the shifted count.
- The ICU select argument chooses a sub-message from a fixed set of keywords, such as female, male and other.
- The ICU choice argument is discouraged because it cannot handle plural rules for many languages and is clumsy for simple selection.
- ICU recommends putting complex arguments (plural, select) as the outermost structure and writing full sentences inside each sub-message; when nesting, put select outside and plural inside, ideally nested only once.
- In ICU message patterns, syntax characters in plain text are quoted with ASCII apostrophes, and a pair of apostrophes produces one apostrophe.
- ICU recommends the typographic apostrophe (U+2019) in human-readable text and keeping the ASCII apostrophe (U+0027) for pattern syntax.
- The ICU User Guide notes that a successor, MessageFormat 2.0, has a draft specification and a Technical Preview in ICU4J.

## How to apply it here
- Write "{count, plural, =0 {No habits yet} one {# habit} other {# habits}}" style strings instead of adding "s" in code.
- Keep each variant a full sentence so a translator can reorder it.
- Flag any copy built as "You have " + n + " items" as a localisation bug.
