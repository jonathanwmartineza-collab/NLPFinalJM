# Network requests from Python in Pyodide: pyfetch, pyxhr and open_url

- Source: pyodide.http — https://pyodide.org/en/stable/usage/api/python-api/http.html (accessed 2026-11-30)
- Publisher: Pyodide project
- Licence: MPL-2.0 · Copy in repo: link only

Why this matters for pyodide-engineer: when Python inside the browser needs a data file, ordinary Python networking does not work the usual way. The `pyodide.http` module is the supported route, and its limits explain many "why can't Python download this?" questions.

## Key facts
- Pyodide's `pyodide.http` module exists because standard Python HTTP libraries such as `urllib` face significant limits in the browser and WebAssembly sandbox.
- In Pyodide there is no raw socket access, only HTTP and HTTPS are available (no TCP or UDP sockets), and cross-origin requests are limited by browser CORS policies.
- Pyodide warns that blocking (synchronous) HTTP calls on the main thread can freeze the browser user interface.
- `pyodide.http.pyfetch()` is an async HTTP client built on the browser Fetch API; it is used with `await` and returns a `FetchResponse`.
- `pyodide.http.pyxhr` is a synchronous, requests-like HTTP client built on XMLHttpRequest, suited to porting blocking code where sync calls are acceptable.
- The Pyodide docs recommend `pyfetch` when you need async/await, streaming, request cancellation, or a responsive page that must not block.
- Extra keyword arguments to `pyfetch()` are passed through as Fetch API options, and `pyfetch()` also accepts an abort `signal` and a custom `fetcher`.
- A Pyodide `FetchResponse` exposes `status`, `status_text`, `ok`, `headers`, `url`, `redirected` and `type`, mirroring the JavaScript Response object.
- A Pyodide `FetchResponse` body can be read with `text()`, `json()`, `bytes()`, `memoryview()` or `buffer()` (a JavaScript ArrayBuffer); `string()` is deprecated since 0.24.0 in favour of `text()`.
- Reading a Pyodide `FetchResponse` body twice raises an `OSError`; call `clone()` first if the body is needed more than once.
- `FetchResponse.raise_for_status()` raises `HttpStatusError`, a subclass of `OSError`, when the status is 4xx or 5xx.
- `FetchResponse.unpack_archive(extract_dir=None, format=None)` unpacks a downloaded archive via `shutil.unpack_archive()`, with formats such as zip, tar, gztar and bztar.
- `pyodide.http.open_url(url)` fetches a URL synchronously and returns a StringIO, but cannot download binary files; use `pyfetch()` for binary data.

## How to apply it here
- Prefer fetching data on the JavaScript side and writing it into the file system once at boot; if Python must fetch, use `pyfetch()` with `raise_for_status()`.
- Remember that requests made from Python still obey the page's CSP connect-src and CORS rules, exactly like JavaScript fetches.
- Never use `open_url` for zip or wheel files, because it does not support binary downloads.
