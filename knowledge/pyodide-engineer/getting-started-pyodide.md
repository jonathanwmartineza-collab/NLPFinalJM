# Getting started: how Python runs in a browser with Pyodide

- Source: Getting started — Version 314.0.8 — https://pyodide.org/en/stable/usage/quickstart.html (accessed 2026-11-30)
- Publisher: Pyodide project
- Licence: MPL-2.0 · Copy in repo: link only

Why this matters for pyodide-engineer: the most common visitor question is "can Python really run in my browser without a server?". The official getting-started page answers it with the minimal setup, the core API and the two-way bridge between Python and JavaScript.

## Key facts
- Pyodide can be tried with no installation in the official Pyodide REPL that runs directly in the browser.
- The Pyodide 314.0.8 getting-started page gives the jsDelivr CDN path for version 314.0.8 under the `pyodide/v314.0.8/full/` folder as the way to include Pyodide.
- Pyodide can also be downloaded from its GitHub releases or built yourself, as an alternative to the CDN.
- Pyodide's loader defines a single async function, `loadPyodide()`, which sets up the Python environment and returns the Pyodide top-level namespace.
- `pyodide.runPython()` takes a string of Python code; if the code ends in an expression, the result is returned translated into JavaScript objects.
- The getting-started example prints `sys.version` from Python to the browser console, showing that a real CPython interpreter runs in the page.
- Right after Pyodide loads, only standard-library packages are available; other packages must be loaded separately.
- Everything defined in Python's global scope is reachable from JavaScript through `pyodide.globals`, for example `pyodide.globals.get("x")`.
- `pyodide.globals.get("x").toJs()` converts a Python list in the Pyodide global scope into a JavaScript array.
- `pyodide.globals.set(name, value)` assigns or creates Python globals from JavaScript, including JavaScript functions that Python can then call.
- Python code in Pyodide can reach JavaScript through the `js` module, for example `js.document` to create and insert DOM elements when running on the main thread.

## How to apply it here
- Answer "does Python run without a server?" with yes: Pyodide is the CPython interpreter compiled to WebAssembly, fetched as static files and run by the visitor's browser.
- Point out that only the standard library is there at first, which is why the first load also fetches NLTK and its data.
- Note that the quickstart runs on the main thread for simplicity; production code like the live NLP box should keep Pyodide in a module Web Worker.
