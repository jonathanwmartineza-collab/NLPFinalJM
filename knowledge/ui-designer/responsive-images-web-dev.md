# Responsive images: constraining, cropping, sizing hints, srcset and sizes

- Source: Responsive images (Learn Responsive Design) — https://web.dev/learn/design/responsive-images (accessed 2026-11-30)
- Publisher: Google (web.dev)
- Licence: CC BY 4.0 for text, Apache 2.0 for code samples (as stated on the page) · Copy in repo: link only

Why this matters for ui-designer: imagery carries much of a polished look, but images that overflow, stretch, shift the layout or look blurry undo it; these rules let a designer specify images that stay crisp, cropped well and stable on every screen.

## Key facts
- web.dev responsive images overflow: text wraps at the screen edge but images have an intrinsic size, so an image wider than the screen overflows and forces horizontal scrolling unless CSS constrains it.
- web.dev responsive images constraint rule: max-inline-size: 100% with block-size: auto stops images, videos and iframes from rendering wider than their container while keeping their aspect ratio.
- web.dev responsive images aspect-ratio: the aspect-ratio property can impose a design ratio such as 2/1 on images from a CMS, but on its own it may squash or stretch the picture.
- web.dev responsive images object-fit: object-fit: contain keeps the image's ratio and leaves empty space around it, while object-fit: cover keeps the ratio and crops the image to fill the box.
- web.dev responsive images object-position: object-position, for example top center, moves the focus of an object-fit crop so the most important part of the picture stays visible.
- web.dev responsive images width and height attributes: always set width and height on an img when the dimensions are known, so the browser reserves space from the ratio and surrounding text does not jump when the image loads.
- web.dev responsive images lazy loading: loading="lazy" suits images below the fold, but a hero image above the fold should not be lazy; loading="eager" overrides a site-wide lazy default.
- web.dev responsive images fetchpriority: fetchpriority="high" on a truly vital image such as the Largest Contentful Paint image fetches it early, but deprioritises other resources like scripts or fonts, so use it sparingly.
- web.dev responsive images srcset width descriptor: srcset lists image files with w descriptors (one w equals one pixel of width), complements rather than replaces src, and lets the browser download a larger file only when needed.
- web.dev responsive images sizes: when srcset uses width descriptors, sizes must give media conditions and expected display widths, for example 33vw above 66em, 50vw above 44em and 100vw otherwise.
- web.dev responsive images density descriptor: x descriptors such as 1x, 1.5x, 2x and 3x describe each file's pixel density relative to src, keeping images sharp on high-density screens.
- web.dev responsive images decorative alt: decorative images need an empty alt attribute, which tells screen readers the image is presentational, whereas a missing alt gives no such signal.
- web.dev responsive images backgrounds: purely decorative images ideally belong in CSS via background-image, and image-set() offers density-based candidates for backgrounds much like srcset.

## How to apply it here
- Add the global rule img, video, iframe { max-inline-size: 100%; block-size: auto } and give every content image width and height attributes.
- Specify crops in the design hand-off as aspect-ratio plus object-fit: cover with an object-position focal point, rather than relying on pre-cropped files.
- Keep the hero image eager with fetchpriority="high" and lazy-load everything below the fold; give decorative flourishes alt="" or move them to CSS.
