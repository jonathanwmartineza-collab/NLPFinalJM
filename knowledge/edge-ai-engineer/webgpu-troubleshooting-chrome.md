# WebGPU troubleshooting in Chrome: no gpu, null adapter, slow GPU

- Source: WebGPU: Troubleshooting tips and fixes — https://developer.chrome.com/docs/web-platform/webgpu/troubleshooting-tips (accessed 2026-11-30)
- Publisher: Google (Chrome for Developers)
- Licence: CC BY 4.0 (content), Apache 2.0 (code samples) · Copy in repo: link only

Why this matters for edge-ai-engineer: when a visitor says the in-browser model will not start, these are the official checks for a missing navigator.gpu, a null adapter or slow WebGPU in Chrome.

## Key facts
- WebGPU needs Chrome 113 or later on ChromeOS, macOS and Windows, and Chrome 121 or later on Android, according to Chrome's troubleshooting guide.
- On Linux, Chrome's WebGPU support is described as experimental and needs both chrome://flags/#enable-unsafe-webgpu and chrome://flags/#enable-vulkan.
- The error "Cannot read properties of undefined (reading 'requestAdapter')" means navigator.gpu is undefined, usually because Chrome is too old or the page is not a secure context.
- WebGPU works only in secure contexts: http: and file: origins fail, while localhost and 127.0.0.1 served over plain HTTP count as secure for local development.
- An error reading requestDevice on undefined means requestAdapter() returned null, so the page got no WebGPU adapter.
- requestAdapter() returns null in Chrome when "Use graphics acceleration when available" is switched off in chrome://settings/system.
- When chrome://gpu says WebGPU was disabled via blocklist or the command line, the visitor's GPU or driver is on Chrome's blocklist; only a manual flag change overrides it.
- requestAdapter() can also return null when no adapter matches the options passed in, or when no hardware or software GPU is present.
- Repeated GPU process crashes can disable WebGPU in Chrome until the page is reloaded or Chrome is restarted.
- If chrome://gpu reports "WebGPU: Software only, hardware acceleration unavailable", WebGPU runs without the GPU and the fix is usually a graphics driver update.
- On Windows, Chrome does not use several GPU adapters at once and picks the adapter used for other Chrome work, usually the integrated GPU, so powerPreference has no effect.
- On Windows, the chrome://flags/#force-high-performance-gpu flag forces Chrome to use the high-performance (discrete) GPU.

## How to apply it here
- Give each failure its own visitor message: no navigator.gpu means "update or switch browser", a null adapter means "graphics acceleration is off or this GPU is blocked".
- Never tell visitors to switch on unsafe flags; offer the non-AI fallback instead and point them to chrome://gpu for their own check.
- Slow answers on a laptop with two GPUs may come from the integrated GPU; record which adapter was used with the speed numbers.
