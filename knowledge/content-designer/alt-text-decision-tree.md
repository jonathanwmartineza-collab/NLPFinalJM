# Writing alt text: the W3C WAI alt decision tree

- Source: An alt Decision Tree — https://www.w3.org/WAI/tutorials/images/decision-tree/ (accessed 2026-11-30)
- Publisher: W3C Web Accessibility Initiative (Education and Outreach Working Group); page status "Updated 13 May 2024"
- Licence: W3C permissive licence rules for WAI material, as stated in the page footer · Copy in repo: link only

Why this matters for content-designer: the agent writes alt text and labels. The decision tree gives a fixed order of questions for deciding whether an image needs alt text at all and what kind, which settles most "what should the alt say?" questions.

## Key facts
- The W3C alt decision tree is worked through in order, stopping at the first question answered "yes"; it covers only the alt attribute on the img element.
- Alt decision tree question 1 asks whether the image contains text: if the same text also appears nearby as real text, or the text is only there for visual effect, the image gets an empty alt attribute.
- Alt decision tree, image containing text with a specific function such as an icon: the alt attribute conveys the function of the image, not its appearance.
- Alt decision tree, image containing text that is not provided anywhere else: the alt attribute should include the text shown in the image (the images-of-text case).
- Alt decision tree question 2 asks whether the image is in a link or button and the control would be hard to understand without it; if yes, the alt attribute describes the link destination or the action performed.
- Alt decision tree question 3 asks whether the image adds meaning: a simple graphic or photograph gets a brief alt description that conveys that meaning.
- Alt decision tree, graphs and complex images: the information in the image should be provided elsewhere on the page, not squeezed into a short alt attribute.
- Alt decision tree, an image that only duplicates nearby real text (such as a logo inside link text) gets an empty alt attribute so the text is not announced twice.
- Alt decision tree question 4 asks whether the image is purely decorative or not intended for users; if yes, it gets an empty alt attribute.
- The W3C alt decision tree states that it does not cover all cases and points to the full WAI Images Tutorial when the right alt text is unclear.
- The W3C alt decision tree notes other techniques for some image types: CSS background images for decorative images, and web fonts instead of images of text.

## How to apply it here
- When a visitor asks for alt text, first ask what the image is for (function, information, decoration), then follow the questions in order.
- For icon buttons, write the action ("Search", "Close menu"), not a description of the picture ("magnifying glass").
- For charts, recommend a visible text summary or data table on the page, with a short alt that names the chart.
