# Knowledge index: python-build-engineer

Read this index first, then the notes that fit the task. Name the notes you used in your answer.

## Quick reference
- Netlify build image: Ubuntu 24.04 Noble; set `PYTHON_VERSION = "3.13"` in netlify.toml `[build.environment]` (no runtime.txt as well).
- requirements.txt in the repo root is pip-installed automatically before the build command.
- Pins: nltk==3.9.4, spacy==3.8.18 (has cp313 wheels), en_core_web_sm 3.8.0 wheel URL.
- Build command (netlify.toml): `node scripts/build-team.mjs && python3 nlp/build_nlp.py && npm run build` (team.json must exist before the Python step reads it).
- `nlp` and `requirements.txt` are in scripts/build-paths.txt (checked 2026-11-26), so Python-only pushes do trigger a deploy.
- Default build limit 15 minutes (Netlify staff, forum); Functions are JS/TS/Go, not Python.
- Deterministic output: sorted inputs and lists, rounded floats, fixed zip dates; the only timestamp is `built`/`seconds` in corpus-stats.json. Fail loudly with non-zero exit (`fail()` and `check()` in nlp/build_nlp.py).

## Notes
- [Running a Python step in the Netlify build](netlify-python-build.md): image, Python version, pip install, netlify.toml, ignore-build gap, limits, troubleshooting. Read before editing netlify.toml or requirements.
- [Deterministic, loud-failing NLP build scripts](deterministic-build-scripts.md): determinism and fail-loud checklists, zipfile and json facts, model install options, sharing code with the browser. Read before editing the build script.
- [pip requirements file format](pip-requirements-file-format.md): Editing requirements.txt: syntax, options, wheel URLs, comments.
- [pip secure installs: hash-checking mode and binary-only installs](pip-secure-installs-hash-checking.md): Adding hashes to requirements or binary-only installs for a safer build.
- [Wheel platform compatibility tags (cp313, abi3, manylinux)](wheel-platform-compatibility-tags.md): Why pip builds from source or finds no wheel: cp313, manylinux tags.
- [Python version specifiers: ==, ~=, wildcards and pre-releases](python-version-specifiers.md): Choosing pins: ==, ~=, wildcards, pre-releases, version ordering.
- [Python venv: creating a clean virtual environment for a local build](python-venv-virtual-environments.md): Running the Python build locally in a clean virtual environment.
- [Status of Python versions: support phases and end-of-life dates](python-release-status-and-support-dates.md): Choosing a Python version: support phases and end-of-life dates.
- [pip download: checking wheels for another platform and Python version](pip-download-cross-platform-wheel-check.md): Checking Linux cp313 wheels exist from a laptop before pushing.
- [Installing spaCy and fixing common install errors](spacy-install-and-troubleshooting.md): spaCy install errors, missing pipeline package, spacy validate.
- [pip repeatable installs: pinning, freeze, hashes and wheelhouses](pip-repeatable-installs.md): Making installs identical across laptop and Netlify: pinning, freeze.
- [SOURCE_DATE_EPOCH: reproducible timestamps in build output](source-date-epoch-reproducible-timestamps.md): Keeping build timestamps reproducible in generated JSON or zips.
- [NLP final architecture](../_shared/nlp-final-architecture.md): where each part runs, file map, owners.
- [Netlify platform for our apps](../_shared/netlify-platform.md)
- [This website: how to use the experts and where their answers come from](../_shared/this-site-how-answers-work.md): grounded answers, sources, getting started, troubleshooting.
- [This website: privacy note](../_shared/this-site-privacy.md): what stays on the device, what the site stores, the model download.
- [This website: the NLP Lab](../_shared/this-site-nlp-lab.md): what NLTK and spaCy do here and where each runs.
- [This website: the on-device AI models](../_shared/this-site-models.md): Quality and Lite tiers, sizes, licences.

Maintained by the knowledge-curator (source-notes skill). Last reviewed 2026-11-30.
