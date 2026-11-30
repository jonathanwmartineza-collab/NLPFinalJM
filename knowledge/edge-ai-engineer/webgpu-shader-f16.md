# WebGPU shader-f16: half-precision models and the f32 fallback

- Source: What's New in WebGPU (Chrome 120) — https://developer.chrome.com/blog/new-in-webgpu-120 (accessed 2026-11-30)
- Publisher: Google (Chrome for Developers)
- Licence: CC BY 4.0 (content), Apache 2.0 (code samples) · Copy in repo: link only

Why this matters for edge-ai-engineer: q4f16 model builds need the WebGPU shader-f16 feature, so the capability check must test for it and fall back to a q4f32 build when it is missing.

## Key facts
- WebGPU's f16 type in WGSL is the IEEE-754 binary16 half-precision format, using 16 bits instead of the 32 bits of f32.
- Chrome 120 added WGSL support for 16-bit floats in WebGPU through the optional "shader-f16" feature.
- In the WebLLM chat demo on an Apple M1 Pro, the f16 Llama 2 7B model was 28% faster at prefill and 41% faster at decoding than the f32 version, according to the Chrome 120 notes.
- Not all GPUs support 16-bit floats in WebGPU, so a page must test adapter.features.has("shader-f16") before using f16 shaders.
- To use 16-bit floats, a WebGPU page passes requiredFeatures: ["shader-f16"] to adapter.requestDevice().
- A WGSL shader that uses f16 must begin with the directive enable f16; otherwise createShaderModule() raises a validation error.
- A common WebGPU fallback declares alias min16float = f16 when shader-f16 is present and alias min16float = f32 when it is not, so one shader serves both paths.
- Chrome 120 set the default maxColorAttachmentBytesPerSample to 32 with up to 64 on request, and allowed maxStorageBuffersPerShaderStage up to 10 beyond the default of 8.
- Chrome 120 added maxBindGroupsPlusVertexBuffers with a default of 24.
- Chrome quantizes WebGPU timestamp queries to 100 microseconds to reduce timing attacks; the "timestamp-query" feature also needs the unsafe WebGPU flag.
- Chrome 120's requestAdapterInfo() type value (discrete GPU, integrated GPU, CPU or unknown) and backend value need the WebGPU Developer Features flag.

## How to apply it here
- In the capability check, read adapter.features.has("shader-f16") and pick the q4f16 build when true and the q4f32 build when false.
- Show the visitor which build was chosen, because a q4f32 build is larger and slower on the same device.
- Log the shader-f16 result with speed measurements so slow devices can be grouped.
