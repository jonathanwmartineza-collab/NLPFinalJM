# Shipping your own Python code into Pyodide

- Source: Loading custom Python code — https://pyodide.org/en/stable/usage/loading-custom-python-code.html (accessed 2026-11-30)
- Publisher: Pyodide project
- Licence: MPL-2.0 · Copy in repo: link only

Why this matters for pyodide-engineer: the live box runs the project's own Python module next to NLTK. The Pyodide docs describe how to get custom code into the virtual file system, import it and call it from JavaScript without pasting long code strings into `runPython`.

## Key facts
- Pyodide's simplest API for running Python is `pyodide.runPython()`, but the docs say hundreds of lines inside `runPython` does not scale for larger code.
- For larger projects the Pyodide docs recommend four steps: make a Python package, load it into the Emscripten virtual file system, import it with `pyodide.pyimport("name")`, then call its functions from JavaScript.
- Pyodide's preferred format for custom Python code is a wheel (.whl) file, installed with `micropip.install()`.
- Custom Python code with C extensions must first be built for Pyodide with the pyodide-build tooling before it can load.
- When downloading custom Python code from an external source, Pyodide recommends serving all files in one archive rather than fetching each script separately.
- From Python, Pyodide code can fetch an archive with `pyodide.http.pyfetch()` and call `await response.unpack_archive()`, which unpacks into the current directory by default.
- `pyfetch()` is Pyodide's convenience wrapper around the JavaScript `fetch` API.
- From JavaScript, a Pyodide app can `fetch` an archive, read it with `arrayBuffer()` and pass it to `pyodide.unpackArchive(buffer, format)`, for example the format `"gztar"`.
- A wheel is a zip archive, so `pyodide.unpackArchive()` can unpack it, but unlike `micropip.install()` it does no dependency resolution; install every dependency yourself first.
- The quickest Pyodide pattern for one external script is to fetch its text and pass it to `pyodide.runPython()`, but that runs whatever the URL returns.
- `pyodide.pyimport("module")` returns a proxy to an imported Python module, so JavaScript can then call `module.some_function(args)` directly.

## How to apply it here
- Keep project Python in one module written to a known folder in the virtual file system, then import it once and reuse the function proxy for every request.
- Fetch data and code from the site's own origin as one archive where possible, to cut round trips on the first load.
- Never run Python text built from visitor input; pass visitor text as an argument to an already-imported function.
