# Text alternatives for images in generated pages

- Source: Images Tutorial — https://www.w3.org/WAI/tutorials/images/ (accessed 2026-11-30)
- Publisher: W3C Web Accessibility Initiative (WAI), Education and Outreach Working Group
- Licence: W3C permissive licence for WAI material ("Permission to Use WAI Material"; software under the W3C Software License), as stated in the page footer · Copy in repo: link only

Why this matters for template-systems-engineer: hero, gallery and card blocks carry images, and a small model must fill their alt text. The renderer needs a rule for each image type so no image is unlabeled or wrongly labelled.

## Key facts
- The W3C images tutorial says images need text alternatives that describe the information or function they represent, so people with disabilities can use them.
- Screen-reader users hear an image's text alternative read aloud or get it as Braille, and speech-input users can focus a linked image with one voice command.
- Text alternatives also help mobile users who turn images off on data roaming, and they make images indexable by search engines.
- An informative image needs at least a short text alternative describing its essential information.
- A decorative image that adds no important information should have a null text alternative, alt="", so assistive technology skips it.
- A functional image, such as an image link or image button, needs a text alternative describing the function (for example "Print"), not the picture.
- Text inside images should be avoided except in logos; when an image of text is used, its text alternative must contain the same words.
- A complex image such as a chart or diagram needs a full text equivalent of its data or information, not just a short alt.
- When a group of images conveys one piece of information, one image's text alternative should carry the information for the whole group.
- An image map needs a text alternative giving overall context, and each clickable area needs its own text describing its purpose or destination.
- The right text alternative depends on the image's context and purpose, so the same photo may need a brief mention on one site and more detail on another.
- Image text alternatives relate to WCAG success criteria 1.1.1 Non-text Content (Level A), 1.4.5 Images of Text (Level AA) and 1.4.9 Images of Text (No Exception) (Level AAA).
- The W3C tutorial warns that removing images to make "text-only versions" makes content less accessible and less functional.

## How to apply it here
- Give every image field in the schema a required alt string plus a decorative flag; when decorative is true, render alt="" regardless of the text.
- For linked images and icon buttons, take the accessible name from the link or button label, not from a description of the picture.
- Never let the model put headline text inside an image; keep text as real HTML so it scales and translates.
