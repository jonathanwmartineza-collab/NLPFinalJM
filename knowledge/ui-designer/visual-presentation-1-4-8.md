# Readable text blocks: WCAG SC 1.4.8 Visual Presentation (line width, leading, alignment)

- Source: Understanding Success Criterion 1.4.8: Visual Presentation — https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html (accessed 2026-11-30)
- Publisher: W3C Web Accessibility Initiative (WAI)
- Licence: W3C Software and Document License (WAI page footer's permissive licence) · Copy in repo: link only

Why this matters for ui-designer: line width, leading, paragraph spacing and alignment are typographic choices; SC 1.4.8 gives research-backed numbers for comfortable reading that a polished layout can meet by default.

## Key facts
- WCAG SC 1.4.8 Visual Presentation is Level AAA and applies to blocks of text, meaning more than one sentence of text.
- WCAG SC 1.4.8 requires a mechanism so users can choose foreground and background colours; the mechanism may be provided by the browser rather than the page.
- WCAG SC 1.4.8 line width: blocks of text should be no wider than 80 characters or glyphs, or 40 for Chinese, Japanese and Korean (CJK) text, because CJK characters are about twice as wide.
- WCAG SC 1.4.8 alignment: text should not be justified to both margins, because uneven word spacing creates "rivers of white" that hinder some readers with cognitive disabilities.
- WCAG SC 1.4.8 line spacing: leading within paragraphs should be at least space-and-a-half, meaning each line top sits 150% of single spacing below the previous line top.
- WCAG SC 1.4.8 paragraph spacing: space between paragraphs should be at least 1.5 times the line spacing, which works out to the next paragraph's first line starting 250% of single spacing below the last line.
- WCAG SC 1.4.8 resizing: text must be resizable to 200 percent without assistive technology and without horizontal scrolling to read a line, judged on a common desktop or laptop display with the window maximised.
- WCAG SC 1.4.8 horizontal scrolling note: two equal columns of text still pass, because each column can be read with vertical scrolling only once it is on screen.
- WCAG SC 1.4.8 long words: wrapping should always be possible unless a single word is more than half the screen width; very long URLs are not treated as reading text.
- WCAG SC 1.4.8 failure F24 is specifying a foreground colour without a background colour, or the reverse, which also fails SC 1.4.3 and 1.4.6.
- WCAG SC 1.4.8 failure F88 is using fully justified text.
- WCAG SC 1.4.8 techniques include C19 left or right alignment in CSS, C20 relative column widths that keep lines near 80 characters or less, C21 line spacing in CSS, and C14 em units for font sizes.
- WCAG SC 1.4.8 benefits low vision users and people with cognitive, language and learning disabilities who otherwise lose their place in dense or wide text.

## How to apply it here
- Cap prose containers at about 70ch (always under 80ch), set body line-height to 1.5 or more, and give paragraphs a bottom margin of at least 1.5 times the line height.
- Use left-aligned (start-aligned) text for body copy; reserve centred text for short headings and never justify paragraphs.
- Always declare background and text colours together on every surface token so user and theme changes stay legible.
