# WebLLM paper: in-browser inference architecture and speed

- Source: WebLLM: A High-Performance In-Browser LLM Inference Engine (arXiv:2412.15803v2) — https://arxiv.org/html/2412.15803v2 (accessed 2026-11-30)
- Publisher: arXiv (paper by Carnegie Mellon University and collaborators)
- Licence: CC BY-SA 4.0 (as stated on the arXiv page) · Copy in repo: link only

Why this matters for edge-ai-engineer: the WebLLM paper explains why the engine is built the way it is and gives measured speed numbers for in-browser versus native inference.

## Key facts
- WebLLM is described in its paper as an open-source JavaScript framework that runs LLM inference entirely inside the web browser, with an OpenAI-style API.
- The WebLLM architecture has three parts: a light frontend engine in the page, a backend MLCEngine running in a web worker, and ahead-of-time compiled WebGPU kernels.
- WebLLM's frontend and backend engines talk by message passing with OpenAI-style requests and responses, which keeps the page UI from blocking during generation.
- WebLLM uses WebGPU for GPU work because WebGPU is backend-agnostic, so one kernel implementation runs across GPU vendors.
- WebLLM uses WebAssembly compiled from C++ with Emscripten for CPU work such as the grammar engine, paged KV-cache management and tensor handling around kernel launches.
- WebLLM relies on MLC-LLM and Apache TVM to compile models into optimized WebGPU kernels, because WebGPU lacks mature kernel libraries; optimizations include kernel fusion and GEMM tiling.
- Each WebLLM model is converted ahead of time into weights plus a WASM model library, both hosted online and downloaded by the browser.
- WebLLM supports structured generation with JSON Schema and context-free grammars through XGrammar.
- WebLLM can load several models in one engine, which the paper suggests for uses such as retrieval-augmented generation.
- In the WebLLM paper's benchmark on an Apple MacBook Pro M3 Max with 4-bit models, Llama-3.1-8B decoded at 41.1 tokens/s in WebLLM versus 57.7 tokens/s natively (71.2% retained).
- In the same WebLLM benchmark, Phi-3.5-mini (3.8B) decoded at 71.1 tokens/s in WebLLM versus 89.3 tokens/s in native MLC-LLM (79.6% retained).
- The WebLLM paper's headline claim is that in-browser inference keeps up to about 80% of native decoding throughput on the same device.
- The WebLLM paper evaluates one device, two models and decoding speed only, so its numbers are not a guide to phones or low-end laptops.

## How to apply it here
- Quote the 80% figure only with its conditions (Apple M3 Max, 4-bit models, decoding speed); measure on the actual target devices before promising speed.
- Keep the engine in a worker, as the WebLLM design assumes, so typing and the Stop button stay responsive.
- Use JSON Schema structured output for answers that the page must parse, and still validate the result.
