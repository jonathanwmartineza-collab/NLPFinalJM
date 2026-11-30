# This website: the on-device AI models (WebLLM tiers, sizes and licences)

- Source: Resources (and the site's model picker) — https://nlpfinaljm.netlify.app/resources (accessed 2026-11-30)
- Publisher: This website
- Licence: MIT · Copy in repo: web/src/pages/ContentPages.tsx, web/src/ai/models.ts

Why this matters: visitors ask which AI model answers them, how big it is and why it runs on their device.

## Models
- WebLLM (Apache-2.0) by the MLC team runs the models in your browser with WebGPU.
- Quality (recommended): Qwen3-4B, needs about 3.4 GB of graphics memory, for laptops with 8 GB of memory or more; licence Apache-2.0; the best answers on your device.
- Lite: Llama-3.2-1B-Instruct, needs about 0.9 GB of graphics memory, for phones and laptops with less memory; licence Llama 3.2 Community Licence; smallest download and fastest, but simple answers, so check facts and maths.
- The chosen model downloads once from Hugging Face and is saved in the browser.
