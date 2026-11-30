# The Open Graph protocol for link previews

- Source: The Open Graph protocol — https://ogp.me/ (accessed 2026-11-30)
- Publisher: Open Graph protocol project (ogp.me)
- Licence: Open Web Foundation Agreement, Version 0.9 (as stated on the page) · Copy in repo: link only

Why this matters for performance-seo-engineer: "What do I need so my site shows a nice preview when I share it on social media?" is one of this agent's example prompts. Open Graph tags are the standard answer.

## Key facts
- The Open Graph protocol has four required properties for every page: og:title, og:type, og:image and og:url.
- Open Graph og:url is the canonical URL of the object and acts as its permanent ID in the graph.
- Open Graph tags are meta elements in the page head that use a property attribute and a content attribute, for example property="og:title".
- The Open Graph protocol is based on RDFa, and its "og" namespace can be declared with a prefix attribute on the html element.
- Optional Open Graph properties include og:description (one to two sentences), og:site_name, og:locale (format language_TERRITORY, default en_US), og:locale:alternate, og:determiner, og:audio and og:video.
- The og:image structured properties are og:image:url, og:image:secure_url (HTTPS alternative), og:image:type (MIME type), og:image:width and og:image:height in pixels, and og:image:alt.
- og:image:alt should describe what is in the image, not caption it, and the protocol says it should be given whenever og:image is given.
- To give several Open Graph values, repeat the tag; when tags conflict, the first (topmost) tag wins.
- An Open Graph structured property such as og:image:width belongs to the nearest root tag above it, and a new root og:image tag starts a new image.
- The Open Graph type website needs no extra properties, and a page without an og:type should be treated as website.
- The Open Graph article type adds article:published_time, article:modified_time, article:expiration_time, article:author, article:section and article:tag.
- Open Graph DateTime values use ISO 8601, and Open Graph URL values must use the http or https scheme.
- Open Graph og:determiner allows a, an, the, blank (the default) or auto.

## How to apply it here
- Give each shareable page og:title, og:type, og:url (absolute, canonical) and og:image as an absolute address served over HTTPS, plus og:image:width, og:image:height and og:image:alt.
- Keep og:title and og:description in step with the HTML title and meta description so search and social previews say the same thing.
- After deploying, check the preview with the target platform's own sharing debugger, since each platform caches previews.
