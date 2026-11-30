# pip download: checking wheels for another platform and Python version

- Source: pip download (pip documentation v26.3) — https://pip.pypa.io/en/stable/cli/pip_download/ (accessed 2026-11-30)
- Publisher: Python Packaging Authority (pip maintainers)
- Licence: unconfirmed · Copy in repo: link only

Why this matters for python-build-engineer: from a Mac or Windows laptop, pip download with target options is the way to prove that every pin in requirements.txt has a wheel for Netlify's Linux x86_64 Python 3.13 before spending a production deploy on it.

## Key facts
- pip download resolves and downloads packages exactly as pip install would, but saves the distribution files into a directory instead of installing them.
- pip download saves files to the current directory by default; -d or --dest sets another directory, and that directory can later be passed to pip install --find-links for offline installs.
- The pip download options --platform, --python-version, --implementation and --abi fetch packages for an interpreter and system other than the one pip is running on.
- The pip documentation states that --only-binary=:all: or --no-deps is required whenever --platform, --python-version, --implementation or --abi is used.
- The pip download target options default to the current interpreter and system, and the pip documentation recommends giving all of them if any one is given.
- The pip --python-version option takes up to three dot-separated integers such as 3, 3.7 or 3.7.3, or a major-minor string without a dot such as 37.
- The pip --implementation option takes cp, pp, jy or ip, and the value py forces implementation-agnostic wheels.
- The pip --only-binary option takes :all: to refuse every source package, :none: to clear the set, or a comma-separated list of package names; a package with no wheel then fails.
- The pip --prefer-binary option chooses a wheel over a source package even when the source package is a newer version.
- Universal wheels and other dependencies with no platform, ABI or implementation constraint still match a pip download that targets a specific platform.
- The pip documentation suggests sysconfig.get_python_version() to find the Python version value and packaging.tags.platform_tags() to find platform values.
- The pip --require-hashes option is implied when any package in the requirements file has a --hash option, and --no-require-hashes prevents that.
- pip download and pip install use the PyPI simple index as the default index URL, which -i or --index-url changes.

## How to apply it here
- Before pushing, a laptop check for the Netlify image can be: pip download -r requirements.txt -d /tmp/wheels --only-binary=:all: --python-version 3.13 --implementation cp --platform manylinux2014_x86_64 (adjust the platform tag to what the packages publish).
- A failure from that check names the package with no Linux cp313 wheel, which is exactly the package that would build from source, or fail, on Netlify.
- Keep the downloaded files out of the repository; they are only evidence for the check.
