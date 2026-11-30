# What standard Python can and cannot do inside Pyodide

- Source: Pyodide Python compatibility — https://pyodide.org/en/stable/usage/wasm-constraints.html (accessed 2026-11-30)
- Publisher: Pyodide project
- Licence: MPL-2.0 · Copy in repo: link only

Why this matters for pyodide-engineer: visitors ask whether "real Python" runs in the browser. The honest answer is "almost all of it": some standard-library modules are removed or stubbed, and threads and processes do not work, which matters for any NLTK or helper code that assumes them.

## Key facts
- Pyodide says most of the Python standard library works, and a large part of the CPython test suite passes apart from tests it explicitly skips or patches.
- Pyodide's `decimal` module uses the C implementation (`_decimal`) only; the pure-Python `_pydecimal` implementation is not available.
- Pyodide leaves out `pydoc` help text for builtins to cut download size; load the `pydoc_data` package to enable it.
- Pyodide replaces the `webbrowser` module with stubs built on browser APIs: `webbrowser.open()`, `webbrowser.open_new()` and `webbrowser.open_new_tab()`.
- In Pyodide, `zoneinfo` only works after installing the time-zone data with `pyodide.loadPackage("tzdata")`.
- In Pyodide, `hashlib` lacks every hash algorithm that depends on OpenSSL, and `ssl` is a stub whose OpenSSL-dependent methods misbehave or raise `NotImplementedError`.
- Pyodide removes these standard-library modules entirely: curses, dbm, ensurepip, fcntl, grp, idlelib, lib2to3, msvcrt, pwd, resource, syslog, termios, tkinter, turtle, turtledemo, venv, winreg and winsound.
- In Pyodide, `multiprocessing`, `threading` and sockets can be imported but do not work, and neither does anything that depends on them.
- In Pyodide, `pty` and `tty` are present but cannot be imported, because they depend on the removed `termios` module.
- Packages that use threads or processes need a patch to run in Pyodide; the docs show detecting thread support via `sys.platform == "emscripten"` and `sys._emscripten_info.pthreads`, then falling back to one thread.
- Pyodide includes `requests` and `urllib3`; in the browser they work roughly as usual, but streaming downloads only happen inside a web worker on a cross-origin isolated site, otherwise the whole body downloads first.
- All Pyodide network calls go through the browser, so certificates, timeouts and proxies are largely out of your control and CORS rules apply as for any JavaScript request.

## How to apply it here
- Keep the shared NLP core free of threads, multiprocessing, sockets and OpenSSL hashes so the same file runs in CPython at build time and in Pyodide.
- If a parity test between CPython and Pyodide differs, check this list first before suspecting NLTK itself.
- Fetch project data files from the same origin so CORS never blocks them.
