# WebGL best practices: memory, draw calls, limits and precision

- Source: WebGL best practices - Web APIs | MDN — https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices (accessed 2026-11-30)
- Publisher: Mozilla (MDN Web Docs)
- Licence: CC-BY-SA-2.5 (prose; code samples CC0-1.0) · Copy in repo: link only

Why this matters for creative-technologist: 3D product viewers, particle systems and WebGL games (including Three.js and PixiJS scenes) live or die by GPU memory, draw calls and device limits; these are the rules that keep them running on mid-range phones.

## Key facts
- WebGL best practice: a well-formed page should generate no WebGL errors except OUT_OF_MEMORY and CONTEXT_LOST_WEBGL; Firefox stops printing descriptive WebGL errors after 32.
- WebGL cannot report total video memory, so budget VRAM conservatively, handle the webglcontextlost event (fired, among other reasons, when the GPU runs out of memory) and offer lower quality settings.
- WebGL objects should be deleted eagerly instead of waiting for garbage collection, and a finished context can be released with the WEBGL_lose_context extension (not needed on page unload).
- GPU compressed textures use less GPU memory and sample faster than JPG or PNG; Basis Universal ships one file that is converted at load time to whichever compressed format the device supports.
- WebGL draw calls should be batched: 1000 sprites should ideally be one drawArrays or drawElements call, helped by texture atlases and degenerate triangles.
- WebGL work should be moved to the vertex shader where possible, because fragment shaders run many more times per draw call than vertex shaders.
- WebGL calls such as getError, getParameter, getProgramParameter, checkFramebufferStatus and readPixels to the CPU can stall the main thread (even 1 ms or more) and should be avoided in production frames.
- WebGL shaders should be compiled and linked in parallel, with the KHR_parallel_shader_compile extension's non-blocking COMPLETION_STATUS query, and compile status should only be checked if linking fails.
- Rendering WebGL to a smaller back buffer (lower canvas.width and height, same CSS size) and upscaling is an easy way to trade quality for speed.
- Practically every system supports at least WebGL MAX_TEXTURE_SIZE 4096, MAX_TEXTURE_IMAGE_UNITS 8, MAX_VERTEX_ATTRIBS 16 and MAX_FRAGMENT_UNIFORM_VECTORS 64; do not assume your desktop's larger limits.
- WebGL alpha:false at context creation can be expensive on some platforms; prefer writing 1.0 to the alpha channel, and prefer RGBA8 over the often-emulated RGB8.
- WebGL mipmaps cost about 33% extra memory for square textures but greatly speed up downscaled 3D textures; skip them for 2D images that are never zoomed out.
- In WebGL 1, highp float in fragment shaders is optional on some older mobile hardware; use the GL_FRAGMENT_PRECISION_HIGH check to fall back to mediump.
- For sharp high-DPI WebGL canvases, MDN recommends ResizeObserver with the device-pixel-content-box option and resizing the canvas in the requestAnimationFrame loop just before drawing, because resizing clears the canvas.

## How to apply it here
- Keep a quality setting (resolution scale, particle count) and drop it automatically when frame times climb or the context is lost.
- Use a texture atlas and instancing so a scene of many objects stays at a small number of draw calls.
- Never call getError or readPixels each frame in shipped code; keep them behind a debug flag.
