# Easy Checks: a first review of a web page's accessibility

- Source: Easy Checks – A First Review of Web Accessibility — https://www.w3.org/WAI/test-evaluate/preliminary/ (accessed 2026-11-30)
- Publisher: W3C Web Accessibility Initiative (WAI)
- Licence: W3C Software and Document License (WAI page footer's permissive licence) · Copy in repo: link only

Why this matters for accessibility-specialist: the most common visitor question is "is my website accessible and what should I fix first?"; WAI's Easy Checks give a short, non-technical triage list that anyone can run before a full audit.

## Key facts
- WAI Easy Checks purpose: Easy Checks give a rough first idea of a page's accessibility; they are not a complete or definitive evaluation, and a page can pass them yet still have significant barriers.
- WAI Easy Checks topics are: page title, image text alternatives, headings, contrast ratio, resize text, keyboard access and visual focus, forms with labels and errors, moving or flashing content, multimedia alternatives, and a basic structure check.
- WAI Easy Checks page title: every page needs a title that briefly describes its content and differs from other pages on the site, ideally front-loaded with the unique part first, because screen readers announce the title first.
- WAI Easy Checks alt text: every img element needs an alt attribute; informative images get text conveying the same meaning, decorative images get alt="", and alt text should not include words like "image of", "button" or "link".
- WAI Easy Checks functional images: a search button image should have alt text "search", not a description such as "magnifying glass", and text inside a logo belongs in its alt text.
- WAI Easy Checks headings: a page should have at least one heading, text that looks like a heading must be marked up as one, and the hierarchy should ideally start with h1 and not skip levels.
- WAI Easy Checks contrast: normal-size text should have a contrast ratio of at least 4.5:1, and the page notes the correct term is luminance contrast rather than colour contrast.
- WAI Easy Checks resize text: at 200% text-only zoom, all text must get larger, nothing may be cut off or overlap, controls must stay usable, and sentences must not need horizontal scrolling.
- WAI Easy Checks keyboard: with the mouse put aside, check you can Tab to every link, field, button and media control, Tab away again without a keyboard trap, follow a logical order, and always see where focus is.
- WAI Easy Checks hover trap: a common keyboard problem is functionality that appears only on mouse hover and never on keyboard focus.
- WAI Easy Checks forms: every control needs an associated label, required fields must be marked by more than colour alone, format hints such as dates belong in the label, and error messages must explain how to fix the problem.
- WAI Easy Checks moving content: anything that moves, blinks or scrolls automatically for more than five seconds needs a way to pause, stop or hide it, and nothing may flash more than three times in one second.
- WAI Easy Checks basic structure: viewing the page with images and styles turned off and the layout linearised shows whether the reading order still makes sense.

## How to apply it here
- When asked "is my site accessible?", run these checks first and rank findings by user impact: keyboard traps and missing labels before cosmetic issues.
- Tell the visitor plainly that Easy Checks are triage; recommend a full WCAG 2.2 AA review with WCAG-EM for a definitive answer.
- Pair each failing check with its WCAG criterion so the visitor can look up the exact requirement.
