# pip secure installs: hash-checking mode and binary-only installs

- Source: Secure installs (pip documentation v26.3) — https://pip.pypa.io/en/stable/topics/secure-installs/ (accessed 2026-11-30)
- Publisher: Python Packaging Authority (pip maintainers)
- Licence: unconfirmed · Copy in repo: link only

Why this matters for python-build-engineer: a build that downloads packages on every deploy trusts the index each time; pip's hash-checking mode makes the Netlify install fail loudly if any downloaded file differs from the one that was tested.

## Key facts
- By default pip does no checks against remote tampering and runs arbitrary code from the distributions it installs.
- The pip secure installs page recommends two measures: hash-checking mode with --require-hashes, and refusing source distributions with --only-binary :all:.
- pip hash-checking mode is turned on for the whole install as soon as any requirement carries a --hash option; the pip documentation calls it all-or-nothing.
- The pip command-line flag --require-hashes forces hash-checking mode on, which the pip documentation suggests for deploy scripts.
- pip hash-checking mode was added in pip 8.0.
- In pip hash-checking mode every requirement must be hashed, every dependency must be listed and hashed, and every requirement must be pinned with ==, a URL or a file path; an unlisted dependency is an error.
- pip recommends sha256 for hash-checking; md5, sha1 and sha224 are refused to avoid a false sense of security.
- A pip requirement may carry several --hash values, which is needed when a package ships different wheels for different platforms or when both a wheel and a source archive should be allowed.
- Hashes that an index such as PyPI puts in a URL fragment only protect pip against corrupted downloads; they do not count as the local hashes that hash-checking mode requires.
- Since pip 26.2, the --no-require-hashes option turns off the automatic all-or-nothing rule, so hashes are checked only where they are given.
- Since pip 23.1, pip uses its cache of locally built wheels in hash-checking mode, checking them against the original source distribution's hashes stored in origin.json.
- pip hash-checking mode also works with pip download and pip wheel; pip download fetches only the preferred archive per package, so hashes for other archives may need adding separately with pip hash.
- The pip documentation says to avoid python setup.py install, python setup.py develop and easy_install, and to use python -m pip install --no-deps . instead.

## How to apply it here
- If the build adopts hashes, generate them for the exact Linux wheels the Netlify image will download (Python 3.13, manylinux x86_64), otherwise the install fails on the server despite passing on a Mac.
- Adding --only-binary :all: to the install avoids compiling source packages during the build, which keeps install time short and predictable.
- Remember that one --hash line switches on the mode for every line, including the spaCy model wheel URL.
