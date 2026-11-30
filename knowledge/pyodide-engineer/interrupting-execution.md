# Interrupting long-running Python in Pyodide

- Source: Interrupting execution — https://pyodide.org/en/stable/usage/keyboard-interrupts.html (accessed 2026-11-30)
- Publisher: Pyodide project
- Licence: MPL-2.0 · Copy in repo: link only

Why this matters for pyodide-engineer: a visitor may paste a huge text or press Stop while NLTK is still working. Knowing how Pyodide can (and cannot) be interrupted decides whether the live box offers a real Stop button or simply terminates and recreates the worker.

## Key facts
- Pyodide interrupts need their own mechanism because WebAssembly has no support for preemptive multitasking, which the native Python interrupt system relies on.
- Pyodide interrupts only work when Pyodide runs in a web worker; the Pyodide docs state this as a requirement for setting up interrupts.
- Pyodide interrupts need a SharedArrayBuffer shared between the main thread and the worker, so the server must send the security headers that SharedArrayBuffer requires (cross-origin isolation).
- The Pyodide API to register the shared memory is `pyodide.setInterruptBuffer(buffer)`, called on the thread where Pyodide runs.
- To request a Pyodide interrupt, write the value 2 (SIGINT) into the interrupt buffer; when Pyodide processes the signal it resets the buffer value to 0.
- By default a Pyodide interrupt raises `KeyboardInterrupt` inside the running Python code.
- A custom SIGINT handler registered with Python's `signal` module is called instead of raising `KeyboardInterrupt` when a Pyodide interrupt fires.
- The Pyodide docs example clears the interrupt buffer (sets index 0 to 0) before each run, in case an earlier interrupt was left set after the previous code finished.
- Pyodide interrupts reach Python code and C code that periodically calls `PyErr_CheckSignals()`; C code that never checks cannot be interrupted this way.
- `pyodide.checkInterrupt()` lets a JavaScript function called from Python check for a pending interrupt and raise it.
- The Pyodide docs show an interruptible blocking sleep built from `Atomics.wait()` with a 50 ms timeout in a loop, calling `pyodide.checkInterrupt()` after each wait.

## How to apply it here
- If the site is not cross-origin isolated (no COOP/COEP headers), SharedArrayBuffer is unavailable, so a true Stop button is not possible; cap input length and use `worker.terminate()` plus a fresh worker as the fallback.
- If interrupts are added later, reset the buffer to 0 before every analysis call and catch `KeyboardInterrupt` in the Python glue so the worker posts a clean "stopped" message.
- Test any interrupt path in a real browser; a timing you did not measure stays NOT RUN.
