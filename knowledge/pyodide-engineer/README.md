# Knowledge index: pyodide-engineer

Read this index first, then the notes that fit the task. Name the notes you used in your answer.

## Quick reference
- Pyodide 314.0.8 = Python 3.14.2; ES-module only: create the worker with `{ type: "module" }` (classic workers fail).
- The app (web/src/nlp/boot.ts, nltk.worker.ts): dynamic `import()` of the pinned jsDelivr `v314.0.8/full/pyodide.mjs`, `loadPyodide({ indexURL: PYODIDE_CDN })`, then `py.loadPackage('nltk')` in parallel with fetching the data zip, `nltk_core.py` and `topic-index.json`.
- nltk 3.9.4 and regex 2026.3.32 are Pyodide packages; spaCy is not (build-time only).
- NLTK data: fetch `/nlp/nltk_data.zip`, `unpackArchive(buf, "zip", { extractDir: "/nltk_data" })`, then `nltk.data.path.insert(0, "/nltk_data")`.
- Return results as JSON strings; never post a PyProxy; destroy proxies you create.
- CSP (meta tag in web/index.html, as of 2026-11-26): `'wasm-unsafe-eval'` plus `https://cdn.jsdelivr.net` in script-src and connect-src are already present; never `'unsafe-eval'`.
- Load only after the visitor's click; measure and show the first-load size.

## Notes
- [Loading Pyodide 314.0.8 in a module Web Worker](loading-and-worker.md): version facts, CDN files, loadPyodide options, worker shape, startup sequence. Read before writing the worker.
- [Pyodide packages, file system and JS/Python conversion](packages-fs-ffi.md): package list, loadPackage, MEMFS, unpackArchive, toJs/to_js. Read when wiring data and results.
- [Pyodide on this site: CSP, download size and pitfalls](csp-size-and-pitfalls.md): current site CSP, required changes, size, test tips, checklist. Read before shipping.
- [Interrupting long-running Python in Pyodide](interrupting-execution.md): Stopping long Python runs: interrupt buffer, SIGINT and limits.
- [Redirecting stdin, stdout and stderr in Pyodide](redirecting-standard-streams.md): Controlling Python stdin, stdout and stderr inside Pyodide.
- [What standard Python can and cannot do inside Pyodide](python-compatibility-limits.md): Which standard-library modules are missing or broken in Pyodide.
- [Shipping your own Python code into Pyodide](loading-custom-python-code.md): Getting your own Python module or archive into Pyodide.
- [micropip: installing extra Python packages inside Pyodide](micropip-api.md): Installing extra packages with micropip: sources, options, lock files.
- [Using Pyodide with bundlers such as Vite](working-with-bundlers.md): CDN versus bundled Pyodide with Vite or webpack.
- [Network requests from Python in Pyodide: pyfetch, pyxhr and open_url](pyodide-http-pyfetch.md): Network requests from Python in Pyodide: pyfetch, pyxhr, open_url.
- [SharedArrayBuffer and cross-origin isolation](sharedarraybuffer-cross-origin-isolation.md): When shared memory is allowed: cross-origin isolation rules.
- [Getting started: how Python runs in a browser with Pyodide](getting-started-pyodide.md): Can Python run in a browser? loadPyodide, runPython, globals.
- [Web Workers: messaging, termination, errors and CSP](using-web-workers.md): Worker messaging, terminate, errors and worker CSP rules.
- [NLP final architecture](../_shared/nlp-final-architecture.md): where each part runs, file map, owners.
- [Web and LLM application security](../_shared/llm-and-web-security.md)
- [This website: how to use the experts and where their answers come from](../_shared/this-site-how-answers-work.md): grounded answers, sources, getting started, troubleshooting.
- [This website: privacy note](../_shared/this-site-privacy.md): what stays on the device, what the site stores, the model download.
- [This website: the NLP Lab](../_shared/this-site-nlp-lab.md): what NLTK and spaCy do here and where each runs.
- [This website: the on-device AI models](../_shared/this-site-models.md): Quality and Lite tiers, sizes, licences.

Maintained by the knowledge-curator (source-notes skill). Last reviewed 2026-11-30.
