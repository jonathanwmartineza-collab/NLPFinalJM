# Wheel platform compatibility tags (cp313, abi3, manylinux)

- Source: Platform compatibility tags (Python Packaging User Guide) — https://packaging.python.org/en/latest/specifications/platform-compatibility-tags/ (accessed 2026-11-30)
- Publisher: Python Packaging Authority
- Licence: unconfirmed · Copy in repo: link only

Why this matters for python-build-engineer: whether pip on the Netlify image (Linux x86_64, Python 3.13) installs a prebuilt wheel or tries to compile from source depends entirely on these tags; "no matching distribution" and slow source builds both trace back to them.

## Key facts
- A Python wheel compatibility tag has three parts written python tag, ABI tag and platform tag joined by hyphens, for example py3-none-any or cp33-cp33m-linux_x86_64.
- A wheel filename is the distribution name, version, optional build tag, then the python, ABI and platform tags, ending in .whl.
- In a wheel's python tag, cp means CPython, pp PyPy, ip IronPython, jy Jython and py any Python implementation, followed by the version without a dot.
- The wheel python tags py2 and py3 mean a release deliberately compatible across that major version; they are not shorthand for py20 or py30.
- In a wheel's ABI tag, abi3 means the CPython stable ABI and none means the wheel has no ABI requirement.
- A pure-Python wheel tagged py3-none-any installs on any Python 3 interpreter and any platform, while a wheel with a cpXY tag and a platform tag needs that exact interpreter version and platform.
- A wheel platform tag is based on sysconfig.get_platform() with hyphens and dots replaced by underscores, for example linux_x86_64 or win32.
- The manylinux_x_y_arch wheel tag means the wheel works on Linux with glibc x.y or newer; for example manylinux_2_24 works on glibc 2.24 and later.
- The legacy wheel tags manylinux1, manylinux2010 and manylinux2014 are aliases for glibc 2.5, 2.12 and 2.17 respectively.
- Older manylinux wheel tags are forward-compatible but not backward-compatible, and the manylinux1 and manylinux2010 build images are end-of-life with no security updates.
- pip needs at least version 20.3 to install wheels with the generic manylinux_x_y tags, version 19.3 for manylinux2014 and 19.0 for manylinux2010.
- The musllinux_x_y_arch wheel tag targets Linux systems using musl version x.y or newer, with Alpine Linux as the main example, while manylinux tags describe glibc-based Linux.
- The macOS wheel tag macosx_x_y_arch means that macOS version or later, arm64 wheels need macOS 11 or later, and universal2 wheels hold both arm64 and x86_64 code.
- Python installers keep an ordered list of supported tags, install a distribution only if one of its tags is on the list, and prefer the most specific build before falling back to pure-Python builds.

## How to apply it here
- A Mac with Apple silicon installs macosx arm64 wheels, but Netlify needs cp313 manylinux x86_64 wheels; check that those exist for every pinned version before pushing.
- If a package has no cp313 wheel for Linux, pip falls back to building from source on Netlify, which is slow and may fail without a compiler; pin a version that ships cp313 wheels instead.
- Model wheels such as the spaCy en_core_web_sm wheel are py3-none-any and install anywhere.
