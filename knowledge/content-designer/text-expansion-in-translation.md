# Text expansion in translation: how much room to leave

- Source: Text size in translation — https://www.w3.org/International/articles/article-text-size (accessed 2026-11-30)
- Publisher: W3C Internationalization Activity
- Licence: unconfirmed · Copy in repo: link only

Why this matters for content-designer: the agent tells teams to leave room for translated text. This W3C article gives the actual expansion figures by string length, which shows why short labels and buttons break first.

## Key facts
- The W3C text-size article cites IBM averages for English-to-European translation: English strings of up to 10 characters expand by 200–300% on average.
- IBM averages quoted by W3C for longer strings: 11–20 characters expand 180–200%, 21–30 characters 160–180%, 31–50 characters 140–160%, 51–70 characters 151–170%, and over 70 characters about 130%.
- The W3C text-size article stresses that shorter strings expand proportionally more than long ones, and that the IBM figures are a general trend, not a rule for every string.
- W3C example of the English word "views": Korean is about 0.8 times as long, Chinese 1.2, Portuguese and French 2.6, German 2.8 and Italian 3 times as long.
- For width comparisons, W3C counts Chinese and Korean characters as about two English characters, because they are roughly twice as wide as Latin characters.
- Short labels are the most likely to break in translation: W3C names labels beside form fields, text inside graphics, and narrow tabs.
- The W3C article shows that the acronym "FAQ" stays "FAQ" in German and French but becomes a two-word phrase in Portuguese and Spanish, so abbreviations may not translate well in tight spaces.
- W3C advises giving translators a list of any abbreviations used, and avoiding abbreviations where space is tight.
- German compound words can be very long and may not wrap; the W3C example turns "Input processing features" into a single 30-letter German word.
- Translation can also make text shorter or taller: Japanese "desktop" has one fewer character but takes more horizontal space, and a two-line Thai example uses about 150% of the vertical space of the Latin text.
- W3C notes that too little text can also be a problem, leaving awkward empty space, so short translations need checking too.
- Layout advice from W3C: use flexible layouts that let text reflow, avoid small fixed-width containers, and keep content separate from presentation so font size and line height can change per language.
- Scripts such as Arabic (especially Nastaliq style), Chinese, Devanagari, Japanese, Korean and Tibetan often need more line height than Latin text, per W3C.
- The W3C article says to account for text expansion when setting database field widths, not only screen layouts.

## How to apply it here
- Plan buttons and tab labels for at least double their English length; short strings are where 200–300% growth happens.
- Never put words inside images or fixed-width pills when the product may be translated.
- Prefer full words over abbreviations in labels, and keep a glossary that translators can use.
