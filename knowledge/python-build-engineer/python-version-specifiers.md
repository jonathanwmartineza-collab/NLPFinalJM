# Python version specifiers: ==, ~=, wildcards and pre-releases

- Source: Version specifiers (Python Packaging User Guide) — https://packaging.python.org/en/latest/specifications/version-specifiers/ (accessed 2026-11-30)
- Publisher: Python Packaging Authority
- Licence: unconfirmed · Copy in repo: link only

Why this matters for python-build-engineer: every pin in requirements.txt is a version specifier, and the difference between ==3.8.18, ~=3.8.0 and ==3.8.* decides whether a later deploy silently installs a different spaCy or NLTK.

## Key facts
- A Python package version follows the public scheme [N!]N(.N)*[{a|b|rc}N][.postN][.devN]: optional epoch, release numbers, then optional pre-release, post-release and development-release parts.
- Python version release numbers are compared component by component with zero padding, so version 1.0 equals 1.0.0.
- In Python version ordering for one release, .devN sorts before aN, aN before bN, bN before rcN, rcN before the final release, and the final release before .postN.
- A Python local version label after a plus sign, such as 1.0+ubuntu.1, is meant for downstream builds and is not allowed on PyPI.
- Python version normalisation ignores case, drops leading zeros, ignores a leading v, and maps spellings such as alpha to a, beta to b, pre or preview to rc, and rev or r to post.
- The Python == specifier is a strict match with zero padding, so == 1.1 does not match 1.1.post1, while == 1.1.* matches both 1.1 and 1.1.post1.
- The Python compatible-release specifier ~= 2.2 means >= 2.2 together with == 2.*, and ~= 1.4.5 means >= 1.4.5 together with == 1.4.*; ~=1 on its own is not allowed.
- Adding a trailing zero to a Python compatible-release specifier narrows it: ~= 2.2.0 means >= 2.2.0 and == 2.2.*.
- The Python exclusive specifier >1.7 allows 1.7.1 but not 1.7.0.post1, and <V excludes pre-releases of V unless V is itself a pre-release.
- The Python arbitrary-equality specifier === compares plain strings with no padding or local-version handling, and tools may warn when it is used.
- Python installers exclude pre-releases and dev releases by default unless one is already installed, is explicitly requested, or is the only version that satisfies the specifier.
- When a Python == specifier has no local label, local labels on candidate versions are ignored, so == 1.0 can match 1.0+abc.

## How to apply it here
- Use exact == pins in a build's requirements.txt so every Netlify deploy installs the version that was tested; ~= allows new patch or minor releases to arrive without a code change.
- A pin such as spacy==3.8.18 installs only that release, whereas spacy~=3.8.0 would accept any later 3.8.x.
- When a build log shows a different version than expected, check for ranges (>=, ~=, wildcards) in requirements.txt or a dependency's own requirements.
