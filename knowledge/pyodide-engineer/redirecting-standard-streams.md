# Redirecting stdin, stdout and stderr in Pyodide

- Source: Redirecting standard streams — https://pyodide.org/en/stable/usage/streams.html (accessed 2026-11-30)
- Publisher: Pyodide project
- Licence: MPL-2.0 · Copy in repo: link only

Why this matters for pyodide-engineer: NLTK and Python warnings print to stdout and stderr, and a stray `input()` call would pop a browser prompt. Controlling the three streams keeps the live box quiet, debuggable and free of surprise dialogs.

## Key facts
- Pyodide has three functions to control standard streams: `pyodide.setStdin()`, `pyodide.setStdout()` and `pyodide.setStderr()`.
- `pyodide.setStdin({ error: true })` makes every read from stdin in Pyodide raise an I/O error (OSError).
- In the browser, the default Pyodide stdin behaves like `setStdin({ stdin: () => prompt() })`, so a Python `input()` call opens a browser prompt dialog; in Node the default reads Node's own standard input.
- A Pyodide `stdin` handler is a zero-argument function returning a line of text, an ArrayBuffer or Uint8Array of UTF-8 bytes, a number 0–255 for one byte, or `undefined`/`null` to signal end of file.
- When a Pyodide stdin handler returns a string without a trailing newline, Pyodide appends a newline; returning `undefined` makes a later `input()` raise `EOFError`.
- A Pyodide `read` handler for stdin receives a Uint8Array, fills it and returns the number of bytes read; the docs suggest it mainly for Node file descriptors.
- The `isatty` option on Pyodide stream handlers controls what `sys.stdin.isatty()` or `sys.stdout.isatty()` returns, which changes how some CLI tools such as pytest behave.
- To raise an I/O error from a Pyodide stdin or read handler, throw `new pyodide.FS.ErrnoError(pyodide.ERRNO_CODES.EIO)`.
- In the browser, the default Pyodide stdout acts like `setStdout({ batched: (str) => console.log(str) })`; in Node it writes to `process.stdout`.
- A Pyodide batched stdout handler receives either a complete line with the newline removed or a flushed partial line, with no flag telling the two apart.
- A Pyodide raw stdout handler receives output one character code at a time; the docs call it inconvenient and kept mainly for backwards compatibility.
- A Pyodide write handler for stdout receives a Uint8Array and must return the number of bytes written.
- Pyodide does not allow combining `isatty: true` with a batched stdout handler.
- Inside a Pyodide input handler, call `pyodide.checkInterrupt()` periodically so a keyboard interrupt can still be raised while waiting for input.

## How to apply it here
- Set `setStdin({ error: true })` in the worker so no Python code can ever open a `prompt()` dialog for the visitor.
- Route stdout and stderr to a batched handler that writes to the console or a debug log, never into the visible page as HTML.
- Keep results flowing back as JSON return values, not as printed text, so stream buffering cannot cut a result in half.
