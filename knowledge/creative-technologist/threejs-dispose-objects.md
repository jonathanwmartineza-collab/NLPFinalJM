# three.js: disposing objects to free GPU memory

- Source: How to dispose of Objects - three.js manual — https://threejs.org/manual/en/how-to-dispose-of-objects.html (accessed 2026-11-30)
- Publisher: three.js project (official manual)
- Licence: unconfirmed (not stated on the page read) · Copy in repo: link only

Why this matters for creative-technologist: 3D product viewers and multi-level games built on three.js leak GPU memory unless geometries, materials and textures are released by hand; this official guide lists what must be disposed and when.

## Key facts
- three.js does not release GPU resources automatically: geometries and materials create WebGL buffers and shader programs, and the application must call the matching dispose() method to free them.
- In three.js, each geometry attribute gets an internal WebGLBuffer, and those buffers are deleted only when BufferGeometry.dispose() is called.
- In three.js, Material.dispose() marks a material for disposal, but a shader program is deleted only after every material sharing that program has been disposed.
- In three.js, disposing a material does not dispose its textures, because one texture can serve several materials; each Texture needs its own Texture.dispose() call to delete its WebGLTexture.
- When a three.js texture uses an ImageBitmap as its source, the app must also call ImageBitmap.close() itself, because Texture.dispose() cannot know whether the bitmap is used elsewhere.
- A three.js WebGLRenderTarget allocates a texture plus framebuffers and renderbuffers, and these are freed only by WebGLRenderTarget.dispose().
- A three.js skeleton can be freed with Skeleton.dispose(), but only when no other active skinned mesh still shares that skeleton.
- Removing a mesh from a three.js scene does not dispose its geometry or material; both must be disposed explicitly, keeping in mind they may be shared by other meshes.
- three.js renderer.info reports how many textures, geometries and shader programs the renderer holds, which helps track down memory leaks.
- Calling dispose() on a three.js texture whose image has not finished loading does nothing, because GPU resources are only allocated after the image loads.
- Reusing a disposed three.js geometry, material, texture or render target causes no error, since the engine recreates the resources, but it can cost a frame, especially if shaders must recompile.
- three.js controls and renderers are the exception to reuse: after dispose() they cannot be used again and must be recreated.
- The three.js manual suggests level changes in a game as a good time to traverse the old scene and dispose obsolete materials, geometries and textures.
- three.js renderer.info.memory may still count some internal textures and geometries after a full cleanup, for example ones used for scene.background or scene.environment; these are reused, not leaked.

## How to apply it here
- In a React-based 3D product viewer, dispose geometries, materials, textures and the renderer when the component unmounts, or the GPU memory stays allocated.
- When swapping product models or colours, dispose the replaced textures separately from their materials.
- Log renderer.info during development to confirm counts fall back after switching scenes or models.
