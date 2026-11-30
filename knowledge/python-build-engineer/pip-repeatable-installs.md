# pip repeatable installs: pinning, freeze, hashes and wheelhouses

- Source: Repeatable Installs (pip documentation v26.3) — https://pip.pypa.io/en/stable/topics/repeatable-installs/ (accessed 2026-11-30)
- Publisher: Python Packaging Authority (pip maintainers)
- Licence: unconfirmed · Copy in repo: link only

Why this matters for python-build-engineer: "same build on a laptop and on Netlify" is what pip calls a repeatable install; this page ranks the options from simple pinning to fully offline bundles, with what each one does and does not protect against.

## Key facts
- The pip documentation describes repeatable installs as a ladder of increasingly strict levels: pinning, hash-checking, and installation bundles (wheelhouses).
- In pip terms, pinning means using the == operator to require one exact version of a package, which protects against bugs or incompatibilities in newly released versions.
- The output of pip freeze is a requirements file that pins the top-level packages and all of their transitive dependencies.
- Installing a pinned requirements file with pip install --no-deps adds protection against installing anything that is not explicitly listed.
- Pinning with == works across operating systems and architectures, but it still trusts the package index and the certificate authority chain, and relies on the index not changing a file without a version change.
- Adding --hash values to pinned pip requirements protects against a compromised index or HTTPS certificate chain, and against a package file changing without its version changing.
- The pip documentation calls hash-checking a good fit for automated server deployments, with the version-control history of the requirements file serving as the audit trail.
- Hash-checking in pip does not give the availability benefits of a private index or a vendored copy: if the index is down, the install still fails.
- The pip documentation recommends pip-tools, which builds on pip, for managing and generating pinned requirements files.
- A pip wheelhouse is made with python -m pip wheel -r requirements.txt --wheel-dir <dir>, which builds and collects every dependency as a wheel so installs work without an index and without recompiling.
- A pip wheelhouse is installed with python -m pip install --force-reinstall --no-index --no-deps pointing at the wheel files.
- Wheels in a pip wheelhouse are compiled, so they are typically specific to one operating system and architecture and are not necessarily portable between machines.
- Hash-checking can be combined with a pip wheelhouse, because both use a requirements file, to make sure future archives come from identical packages.

## How to apply it here
- For a Netlify build, exact == pins of every direct dependency are the minimum; generating the full list with pip freeze from a clean virtual environment also pins transitive packages such as numpy.
- A wheelhouse built on a Mac will not install on Netlify's Linux image, so do not commit one for the build; rely on pinned downloads from PyPI instead.
- Record the pip freeze output from the passing local run as evidence that the local and Netlify environments match.
