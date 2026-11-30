# Installing spaCy and fixing common install errors

- Source: Install spaCy (spaCy Usage Documentation) — https://spacy.io/usage (accessed 2026-11-30)
- Publisher: Explosion (spaCy)
- Licence: unconfirmed · Copy in repo: link only

Why this matters for python-build-engineer: "spaCy can't find en_core_web_sm" or "No module named spacy" in a build log is usually an environment or pipeline-package problem that the official install page explains directly.

## Key facts
- spaCy requires 64-bit CPython 3.7 or newer and runs on Linux and other Unix systems, macOS and Windows, on x86 and ARM.
- spaCy's documented pip install steps are pip install -U pip setuptools wheel, then pip install -U spacy, ideally inside a virtual environment created with python -m venv.
- spaCy releases are published both as source packages and as binary wheels.
- spaCy trained pipelines are separate packages; the documented download command is python -m spacy download en_core_web_sm.
- spaCy extras are installed with bracket syntax, for example spacy[lookups,transformers]; the lookups extra is only needed when training your own models, because trained pipelines already include that data.
- spaCy recommends starting from a clean virtual environment when upgrading, installing the latest compatible trained pipelines and removing old incompatible ones.
- The command python -m spacy validate reports installed pipeline packages that are incompatible with the installed spaCy version and prints installation tips.
- spaCy pipeline compatibility with each spaCy version is listed in a compatibility table in the spacy-models repository, not inferred from version numbers alone.
- The spaCy error "No compatible model found" means the pipeline does not exist or is not available for the installed spaCy version.
- The spaCy error "No module named spacy" means spaCy is not installed in the active environment, so the virtual environment should be checked, for example with which python.
- An import error naming a pipeline package, such as en_core_web_sm, means that pipeline package is not installed; pip list or pip freeze shows what is installed.
- The spaCy message "Command not found: spacy" happens because spaCy provides python -m spacy rather than a command on PATH, so python -m spacy should be used.
- The spaCy error "'module' object has no attribute 'load'" means a local file or folder named spacy is shadowing the real module.
- On Windows, Git's CRLF conversion can corrupt binary spaCy model files and cause "Unhashable type: 'list'"; setting core.autocrlf to false or a .gitattributes -text rule fixes it.

## How to apply it here
- In a Netlify build, prefer installing the pipeline as a pinned wheel line in requirements.txt over running python -m spacy download in the build command, so the model version is fixed and installed in the same pip step.
- If the build log says the pipeline cannot be loaded, first check that the model wheel line is in requirements.txt and that the spacy-models compatibility table lists that model version for the pinned spaCy version.
- Run python -m spacy validate in the local virtual environment after any spaCy upgrade, before pushing.
