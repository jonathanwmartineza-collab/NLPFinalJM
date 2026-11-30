# Using Pyodide with bundlers such as Vite

- Source: Working with Bundlers — https://pyodide.org/en/stable/usage/working-with-bundlers.html (accessed 2026-11-30)
- Publisher: Pyodide project
- Licence: MPL-2.0 · Copy in repo: link only

Why this matters for pyodide-engineer: the site is built with Vite, and the choice between loading Pyodide from a CDN or bundling its files decides the CSP, the first-load path and whether the live box works offline.

## Key facts
- The Pyodide docs describe two approaches with bundlers: load Pyodide from a CDN, or bundle the Pyodide files with the app.
- Loading Pyodide from a CDN is called the simplest approach, sufficient for most use cases and recommended for most users; it needs no extra bundler configuration.
- With the CDN approach, pass `indexURL` to `loadPyodide()` pointing at the jsDelivr folder for the exact version, for example the `pyodide/v<version>/full/` path.
- Bundling Pyodide files is for applications that must work offline or have specific hosting requirements.
- For Webpack projects there is an official Pyodide Webpack Plugin that loads Pyodide from a local bundle.
- The Pyodide Vite instructions were tested with Pyodide 0.26.2, Vite 5.4.9 and vite-plugin-static-copy 2.0.0, so newer versions may need checking.
- With Vite, exclude Pyodide from dependency pre-bundling by setting `optimizeDeps.exclude: ["pyodide"]` in the Vite config.
- With Vite, the docs use vite-plugin-static-copy to copy the Pyodide npm package files into `dist/assets`, excluding Markdown, HTML, `.d.ts` files, wheels and nested node_modules.
- When Pyodide is bundled without wheels, packages can still come from the CDN by passing `packageBaseUrl` (the jsDelivr full folder) alongside a local `indexURL`.
- To bundle selected Pyodide packages locally, copy only the exact `.whl` files needed and rewrite `pyodide-lock.json` so it lists only those packages.
- The Pyodide docs advise naming exact `.whl` filenames rather than a `*.whl` glob, so unused packages are not copied into the build.
- The Pyodide docs say to check a bundled setup in both Vite dev mode (`npx vite`) and a production build (`npx vite build` then `npx vite preview`).

## How to apply it here
- With the CDN approach, keep one pinned version constant for the CDN path so the loader, wasm and lock file always match.
- If the site ever self-hosts Pyodide, the CDN host can leave the CSP, but the deploy grows; measure the size first.
- Test the worker in both `vite` dev and `vite build` + `vite preview`, because worker and asset paths differ between them.
