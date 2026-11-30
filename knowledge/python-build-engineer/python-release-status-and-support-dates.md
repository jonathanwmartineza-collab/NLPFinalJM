# Status of Python versions: support phases and end-of-life dates

- Source: Status of Python versions (Python Developer's Guide) — https://devguide.python.org/versions/ (accessed 2026-11-30)
- Publisher: Python Software Foundation
- Licence: unconfirmed · Copy in repo: link only

Why this matters for python-build-engineer: choosing PYTHON_VERSION for a Netlify build means choosing a release that still gets fixes and that the pinned packages ship wheels for; this page gives the official phases and dates.

## Key facts
- Python releases move through five phases defined in PEP 602: feature, prerelease, bugfix, security, and end-of-life.
- A Python release in the bugfix phase accepts bug and security fixes and gets new binary installers roughly every two months.
- A Python release enters the security phase two years after release (18 months for versions before 3.13); after that only security fixes are accepted and no more binaries are released, though source-only releases may still appear.
- Python support ends five years after a release's first version, at which point the release cycle is frozen.
- Python 3.13 was first released on 2024-10-07, is in the security phase as of this page, and has a scheduled end of life in October 2029.
- Python 3.14 was first released on 2025-10-07 and is in the bugfix phase, with end of life scheduled for October 2030.
- Python 3.15 was first released on 2026-10-09 and is in the bugfix phase, with end of life scheduled for October 2031.
- Python 3.12 (first released 2023-10-02) and Python 3.11 (first released 2022-10-24) are in the security phase, with end of life scheduled for October 2028 and October 2027.
- Python 3.10 reached end of life on 2026-10-01, and Python 3.9 reached end of life on 2025-10-31.
- The main development branch of CPython is the future Python 3.16, scheduled for first release on 2027-10-06, and is the only branch that accepts new features.
- Python 2.7 reached end of life on 2020-01-01.
- Dates marked as scheduled on the Python versions page may be adjusted by the release managers.

## How to apply it here
- Python 3.13 still receives security fixes until about October 2029, so it remains a safe PYTHON_VERSION for a build step; the cost is that new 3.13 binary installers are no longer published.
- Before moving a build to a newer Python (for example 3.14), confirm that every pinned package, including spaCy, publishes wheels for that version.
- Never pin a build to Python 3.10 or older: those releases no longer receive security fixes.
