# pip requirements file format

- Source: Requirements File Format (pip documentation v26.3) — https://pip.pypa.io/en/stable/reference/requirements-file-format/ (accessed 2026-11-30)
- Publisher: Python Packaging Authority (pip maintainers)
- Licence: unconfirmed · Copy in repo: link only

Why this matters for python-build-engineer: Netlify installs requirements.txt automatically before the build command, so every pin, comment, wheel URL and option in that file must follow pip's own syntax or the build fails at the install step.

## Key facts
- In a pip requirements file, each line names one thing to install or gives arguments to pip install, such as a requirement specifier, an archive URL or path, or an option.
- A pip requirements file is read as UTF-8 by default; a PEP 263-style coding comment such as "# -*- coding: latin-1 -*-" changes the encoding.
- In a pip requirements file, a line starting with # is ignored, and whitespace followed by # starts a comment that runs to the end of the line.
- In a pip requirements file, a line ending in an unescaped backslash continues on the next line, and comments are stripped only after continuations are joined.
- pip requirements files accept global options on their own lines, including --index-url, --extra-index-url, --no-index, --find-links, --constraint, --requirement, --only-binary, --no-binary, --prefer-binary, --require-hashes and --pre, and each affects the whole pip install run.
- pip requirements files accept two per-requirement options, --hash for hash-checking mode and --config-settings, which were added in pip 7.0.
- A pip requirements file can include another file with -r other-requirements.txt and apply a constraints file with -c constraints.txt.
- A pip requirement can pin an exact version with ==, for example "docopt == 0.6.1", and can carry extras in brackets and an environment marker after a semicolon.
- A pip requirement can point straight at an archive with the "name @ URL" form, and a line can also be a local wheel file path.
- pip requirements files expand environment variables written as ${API_TOKEN}, using braces and an uppercase name, from the host environment at install time; this was added in pip 10.0.
- pip does not expand the $VARIABLE or %VARIABLE% forms in requirements files; only the ${VARIABLE} form works.
- The pip documentation warns that the full requirements-file syntax is intended for pip, so other tools may not accept everything pip does.

## How to apply it here
- Pin every package in requirements.txt with ==, and add the spaCy model as a direct wheel line in the "name @ URL" form so the model never downloads from a script during the build.
- Keep options such as --only-binary on their own line at the top of the file, because they apply to the whole install.
- Never put tokens literally in requirements.txt; if a private index is ever needed, use ${VARIABLE} expansion with the value stored as a Netlify environment variable.
