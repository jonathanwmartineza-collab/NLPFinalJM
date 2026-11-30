# Python venv: creating a clean virtual environment for a local build

- Source: venv — Creation of virtual environments (Python 3 documentation) — https://docs.python.org/3/library/venv.html (accessed 2026-11-30)
- Publisher: Python Software Foundation
- Licence: PSF Documentation Licence (Python documentation terms) · Copy in repo: link only

Why this matters for python-build-engineer: "how do I run the NLP build on my laptop before I push" starts with a clean virtual environment, so that the local install matches the Netlify install from the same requirements.txt.

## Key facts
- The Python venv module creates a lightweight virtual environment with its own site-packages, built on top of an existing base Python and isolated from the base environment's packages by default.
- The Python command to create a virtual environment is python -m venv followed by a directory, conventionally .venv or venv in the project folder.
- The Python documentation says a virtual environment should not be checked into source control, is disposable, and cannot be moved or copied; it should be recreated at the new location instead.
- A Python virtual environment is not portable because installed scripts have shebang lines with the absolute path of the environment's interpreter; the documented way to recreate one is a requirements.txt installed with the environment's pip.
- Creating a Python virtual environment writes a pyvenv.cfg file whose home key points to the base Python installation and whose include-system-site-packages key is true only with --system-site-packages.
- Creating a Python virtual environment bootstraps pip with ensurepip unless --without-pip is given, and --upgrade-deps upgrades pip to the latest PyPI release.
- Since Python 3.13, venv adds a .gitignore inside the new environment by default so Git ignores the whole directory; --without-scm-ignore-files turns this off.
- The Python venv option --clear deletes the contents of an existing environment directory before creating it again, which gives a clean reinstall.
- A Python virtual environment is activated in bash or zsh with source <venv>/bin/activate, in fish with activate.fish, and on Windows PowerShell with <venv>\Scripts\Activate.ps1; deactivate leaves it.
- Activating a Python virtual environment is optional: running <venv>/bin/python by its full path uses the environment without changing PATH.
- Python code can detect a virtual environment by checking that sys.prefix differs from sys.base_prefix; the VIRTUAL_ENV variable is not reliable because activation is optional.
- Since Python 3.12, setuptools is no longer installed as a core dependency of a new virtual environment.
- The Python venv module is not available on Android, iOS or WASI (WebAssembly) platforms.

## How to apply it here
- Local recipe: python3.13 -m venv .venv, then .venv/bin/python -m pip install -r requirements.txt, then run the build script with .venv/bin/python, so the same pins as Netlify are used.
- Use --clear (or delete .venv) before a release check, so packages left over from earlier experiments cannot hide a missing pin.
- Make sure the local interpreter is the same minor version as PYTHON_VERSION in netlify.toml, because wheels are tagged per Python version.
