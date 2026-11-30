# High-performance CSS animations: transform, opacity and DevTools checks

- Source: How to create high-performance CSS animations — https://web.dev/articles/animations-guide (accessed 2026-11-30)
- Publisher: Google (web.dev)
- Licence: CC-BY-4.0 (code samples Apache-2.0), stated in the page footer · Copy in repo: link only

Why this matters for motion-designer: the studio rule "animate transform and opacity only" comes from this guidance, and the DevTools steps here are how a motion spec is proven smooth before hand-off.

## Key facts
- web.dev advises moving elements with the translate function of transform, resizing them with the scale function of transform, rotating them with rotate, and showing or hiding them by animating opacity.
- web.dev advises checking any property other than transform and opacity against the rendering pipeline before animating it, and avoiding properties that trigger layout or paint unless absolutely necessary.
- Limiting animations to opacity and transform keeps them in the compositing stage of rendering, which web.dev names as the goal for smooth animation.
- Browser support for the recommended properties: transform from Chrome 36, Edge 12, Firefox 16 and Safari 9; opacity from Chrome 1, Edge 12, Firefox 1 and Safari 2; will-change from Chrome 36, Edge 79, Firefox 36 and Safari 9.1.
- The will-change property tells the browser an element is about to change so it can promote it to its own layer, letting it repaint without repainting the rest of the layout.
- web.dev warns that layer creation can cause other performance problems, so will-change should be used sparingly and only after a graphics performance issue is observed.
- For elements that change rarely, web.dev says to set will-change from JavaScript shortly before the change and remove it once the change has stopped; keep it permanently only on elements that are always about to change, such as a sliding sidebar.
- In browsers without will-change support, transform: translateZ(0) forces layer creation as a fallback.
- To check for layout cost in Chrome DevTools, record in the Performance panel while the animation runs and read the Summary tab; a nonzero Rendering value can mean layout work.
- In the web.dev comparison, an animation of top and left cost 37 ms of rendering and 79 ms of painting and dropped 50% of frames, while the transform version showed zero for both and dropped 1%.
- To watch dropped frames in Chrome DevTools, open the Rendering tab and enable the FPS meter; to see repaints, enable Paint Flashing in the Rendering tab and look for areas that light up but should not change.
- In Firefox DevTools, Recalculate Style entries in the Performance panel's Waterfall show the browser restarting the rendering pipeline for an animation.
- web.dev notes that paint effects such as blur cost more to paint than simple shapes, and the paint profiler shows whether one property causes paint problems.

## How to apply it here
- Write slide, grow and fade effects as transform and opacity in every spec table; reject width, height, top and left animations in review.
- Add will-change only after a Performance recording shows a problem, and remove it after the animation ends.
- Include the FPS meter and Paint Flashing checks in the motion test notes for each hand-off.
