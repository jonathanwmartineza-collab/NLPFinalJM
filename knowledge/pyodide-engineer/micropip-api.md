# micropip: installing extra Python packages inside Pyodide

- Source: API Reference — micropip 0.11.1 documentation — https://micropip.pyodide.org/en/stable/project/api.html (accessed 2026-11-30)
- Publisher: Pyodide project (micropip)
- Licence: unconfirmed · Copy in repo: link only

Why this matters for pyodide-engineer: visitors and teammates ask "can I just pip install X in the browser?". micropip is Pyodide's installer, and its rules decide which packages can load at all, where they come from and how to pin them for repeatable loads.

## Key facts
- The micropip 0.11.1 API reference documents `micropip.install`, `list`, `freeze`, `uninstall`, `set_index_urls` and three mock-package helpers.
- `micropip.install()` is async (call it with `await`) and installs the requested package plus all of its dependencies.
- `micropip.install()` looks first in the Pyodide lock file and otherwise loads the package from PyPI.
- micropip can only load pure-Python wheels or wasm32/emscripten wheels built by Pyodide; packages with native code that Pyodide has not built cannot be installed.
- In web browsers micropip caches packages downloaded from PyPI; in Node.js packages are not cached and are downloaded again on every `micropip.install` call.
- A micropip requirement that ends in `.whl` is treated as a wheel URI: `http:`/`https:` means a URL, `emfs:` means a path in Pyodide's Emscripten file system, and `file:` works only in Node.
- micropip `keep_going=False` (default) raises an error at the first dependency with no usable wheel; `keep_going=True` collects all such errors and reports them at the end.
- micropip `deps=True` (default) installs the dependencies listed in each package's METADATA; `deps=False` skips them.
- micropip `pre=False` (default) finds only stable releases; `pre=True` also allows pre-release and development versions.
- micropip `index_urls` sets the package index (default is PyPI's JSON API); a `{package_name}` placeholder is substituted, and several URLs are tried in order.
- micropip `reinstall=False` (default) errors if an incompatible version is already installed; with `True` it replaces it, but already-imported modules need `importlib.reload()`.
- `micropip.freeze()` returns JSON usable as a `pyodide-lock.json`; loading Pyodide with that file via `lockFileURL` lets `pyodide.loadPackage()` load the same packages faster and with consistent versions.
- `micropip.add_mock_package(name, version)` registers a fake package so it is skipped when it appears as a dependency.
- `micropip.uninstall()` only removes packages installed from a wheel file, that is, packages with distribution metadata.

## How to apply it here
- Prefer `pyodide.loadPackage()` for packages Pyodide already ships (such as nltk and regex); reserve micropip for pure-Python extras.
- If micropip is ever used, pin exact versions and consider `freeze()` to produce a lock file, so every visitor gets the same packages.
- Remember that micropip's PyPI downloads need the PyPI hosts in the site's connect-src CSP; same-origin wheels avoid that.
