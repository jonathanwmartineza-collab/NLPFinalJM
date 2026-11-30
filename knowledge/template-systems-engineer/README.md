# Knowledge index: template-systems-engineer

Read this index first, then the notes that fit the task. Name the notes you used in your answer.

## Quick reference
- The model fills JSON; code renders HTML; every string escaped; palettes from a fixed list.
- Blocks accessible by construction; one file; no network; 360 px and up; light and dark.
- Refine by editing the JSON.

## Notes
- [Rendering model output safely (OWASP XSS Prevention)](xss-safe-rendering.md): when adding a block, field or link to the Studio renderer
- [JSON Schema validation keywords for model-filled specs](json-schema-for-small-models.md): when changing the Studio schema or WebLLM JSON mode
- [Landmark regions for generated page templates](aria-landmark-regions.md): when choosing wrapper elements and labels for page blocks.
- [Heading ranks and page structure for generated pages](heading-structure.md): when deciding heading levels for generated blocks.
- [Labelling form controls in generated contact and signup blocks](form-labels.md): when building contact, signup or booking form blocks.
- [The JSON standard (RFC 8259) and what it means for model output](json-rfc8259.md): when parsing or repairing model JSON output.
- [JSON Schema object keywords: closing schemas and required fields](json-schema-object-keywords.md): when closing schemas, setting required fields or handling nulls.
- [The viewport meta element for mobile-ready generated pages](viewport-meta.md): when generated pages look tiny or zoomed out on phones.
- [Light and dark themes with prefers-color-scheme](prefers-color-scheme.md): when adding light and dark themes to generated pages.
- [Respecting prefers-reduced-motion in generated pages](prefers-reduced-motion.md): when adding animation or transitions to page blocks.
- [Accessible data tables for schedule, pricing and comparison blocks](accessible-data-tables.md): when rendering schedule, pricing or comparison tables.
- [Text alternatives for images in generated pages](image-text-alternatives.md): when image blocks need alt text rules.
- [WebLLM: on-device models in the browser](../_shared/webllm-on-device.md)
- [One-shot prompting](../_shared/one-shot-prompting.md)
- [Web and LLM application security](../_shared/llm-and-web-security.md)
- [This website: how to use the experts and where their answers come from](../_shared/this-site-how-answers-work.md): grounded answers, sources, getting started, troubleshooting.
- [This website: privacy note](../_shared/this-site-privacy.md): what stays on the device, what the site stores, the model download.
- [This website: the NLP Lab](../_shared/this-site-nlp-lab.md): what NLTK and spaCy do here and where each runs.
- [This website: the on-device AI models](../_shared/this-site-models.md): Quality and Lite tiers, sizes, licences.

Maintained by the knowledge-curator (source-notes skill). Last reviewed 2026-11-30.
