# WebGPU limits: default buffer sizes and requiredLimits

- Source: GPUSupportedLimits — https://developer.mozilla.org/en-US/docs/Web/API/GPUSupportedLimits (accessed 2026-11-30)
- Publisher: Mozilla (MDN Web Docs)
- Licence: Creative Commons (MDN prose, per MDN's attribution page) · Copy in repo: link only

Why this matters for edge-ai-engineer: model weights are split into GPU buffers, so the buffer-size limits an adapter reports decide whether a model can load on a given device.

## Key facts
- GPUSupportedLimits is the WebGPU interface that lists the limits supported by a GPUAdapter; it is read through the adapter.limits property and every property is read-only.
- GPUSupportedLimits is marked "Limited availability" on MDN, is not Baseline, needs a secure context (HTTPS) and is available inside Web Workers.
- To ask for more than the defaults, pass a requiredLimits object to adapter.requestDevice(); its property names match those of GPUSupportedLimits.
- Browsers usually report WebGPU limits in tiers rather than exact values, to reduce fingerprinting; with tiers 2048, 8192 and 32768, a GPU whose real limit is 16384 reports 8192.
- The WebGPU default maxBufferSize is 268,435,456 bytes (256 MB), the largest single buffer guaranteed without requesting a higher limit.
- The WebGPU default maxStorageBufferBindingSize is 134,217,728 bytes (128 MB), the largest storage buffer range bound to one shader binding by default.
- The WebGPU default maxComputeWorkgroupStorageSize is 16,384 bytes and the default maxComputeInvocationsPerWorkgroup is 256.
- The WebGPU default maxComputeWorkgroupSizeX and maxComputeWorkgroupSizeY are 256, maxComputeWorkgroupSizeZ is 64, and maxComputeWorkgroupsPerDimension is 65,535.
- The WebGPU default maxStorageBuffersPerShaderStage is 8, maxBindGroups is 4 and maxUniformBufferBindingSize is 65,536 bytes.
- maxInterStageShaderComponents is deprecated in WebGPU in favour of maxInterStageShaderVariables, whose default is 16.
- MDN advises testing WebGPU limits on real devices because tier values differ between browsers and can change over time.

## How to apply it here
- Read adapter.limits.maxBufferSize and maxStorageBufferBindingSize in the capability check and log them with the device name, next to load success or failure.
- Request only the limits the model needs and fall back to a smaller model when requestDevice() cannot grant them.
- Do not hard-code one GPU's limit values in tests; limits are bucketed and differ by browser.
