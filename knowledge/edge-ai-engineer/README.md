# Knowledge index: edge-ai-engineer

Read this index first, then the notes that fit the task. Name the notes you used in your answer.

## Quick reference
- Model IDs from the pinned package's prebuiltAppConfig.model_list; never guessed.
- Consent before download; progress; cache controls; Web Worker engine.
- 4,096-token budget in code; short answers; JSON for structured output.

## Notes
- [WebLLM engine setup, streaming and workers](webllm-engine-and-workers.md): when creating, loading, streaming or moving the on-device engine into a worker
- [WebLLM API: engine methods, chat options and request fields](webllm-api-options.md): when setting the context window, max_tokens, resets or structured output
- [WebGPU: getting a device, errors and device loss](webgpu-device-and-errors.md): when writing the capability check, out-of-memory or lost-GPU handling
- [Browser storage quotas and eviction for model weights](browser-storage-quotas-eviction.md): Storage quota, persist(), eviction or QuotaExceededError for model weights.
- [Caching AI models in the browser](cache-models-in-browser.md): Choosing Cache API, OPFS or IndexedDB to cache a model; HTTP cache headers.
- [WebLLM paper: in-browser inference architecture and speed](webllm-paper-architecture.md): How WebLLM works inside and how fast it is versus native inference.
- [Qwen3-4B model card: size, context, thinking mode and sampling](qwen3-4b-model-card.md): Qwen3-4B size, licence, context length, thinking mode or sampling settings.
- [Llama 3.2 Community License: what a site must do](llama-3-2-licence-terms.md): Licence duties for serving Llama 3.2 ("Built with Llama", notice, naming).
- [WebGPU troubleshooting in Chrome: no gpu, null adapter, slow GPU](webgpu-troubleshooting-chrome.md): navigator.gpu undefined, null adapter, blocklist or slow WebGPU in Chrome.
- [WebGPU limits: default buffer sizes and requiredLimits](webgpu-supported-limits.md): WebGPU buffer-size limits, requiredLimits and limit tiers.
- [Web Workers: messaging, transfer, errors and CSP](web-workers-guide.md): Running the model in a Web Worker: messages, transfer, errors, CSP.
- [WebGPU shader-f16: half-precision models and the f32 fallback](webgpu-shader-f16.md): shader-f16 check and choosing q4f16 versus q4f32 builds.
- [Background Fetch for large model downloads](background-fetch-model-downloads.md): Making large model downloads survive tab close or network loss.
- [WebLLM: on-device models in the browser](../_shared/webllm-on-device.md)
- [Web and LLM application security](../_shared/llm-and-web-security.md)
- [One-shot prompting](../_shared/one-shot-prompting.md)
- [This website: how to use the experts and where their answers come from](../_shared/this-site-how-answers-work.md): grounded answers, sources, getting started, troubleshooting.
- [This website: privacy note](../_shared/this-site-privacy.md): what stays on the device, what the site stores, the model download.
- [This website: the NLP Lab](../_shared/this-site-nlp-lab.md): what NLTK and spaCy do here and where each runs.
- [This website: the on-device AI models](../_shared/this-site-models.md): Quality and Lite tiers, sizes, licences.

Maintained by the knowledge-curator (source-notes skill). Last reviewed 2026-11-30.
