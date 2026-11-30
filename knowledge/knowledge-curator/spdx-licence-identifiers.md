# SPDX licence identifiers for recording a source's licence

- Source: SPDX License List — https://spdx.org/licenses/ (accessed 2026-11-30)
- Publisher: SPDX Workgroup, a Linux Foundation project
- Licence: proprietary (publisher's terms; the page footer carries an all-rights-reserved notice) · Copy in repo: link only

Why this matters for knowledge-curator: every note has a "Licence:" line; writing it as an exact SPDX short identifier (MIT, CC-BY-4.0, Apache-2.0) makes licences unambiguous, comparable across notes and checkable by a script.

## Key facts
- The SPDX License List is part of the SPDX Specification and lists commonly found licences and exceptions for free, open or collaborative software, data, hardware and documentation.
- The SPDX License List gives each licence a standardised short identifier, a full name, the licence text and a canonical permanent URL.
- The SPDX License List version shown on 2026-11-30 was 3.29.0, dated 2026-09-16, and the main table listed about 740 licences.
- SPDX licence exceptions are combined with a licence using the licence-expression operator WITH, for example a GPL licence WITH a named exception.
- SPDX identifiers for common permissive software licences include MIT (MIT License), Apache-2.0 (Apache License 2.0), BSD-2-Clause, BSD-3-Clause, ISC, Zlib and 0BSD, all marked OSI Approved on the list.
- SPDX identifiers for Creative Commons 4.0 licences are CC-BY-4.0, CC-BY-SA-4.0, CC-BY-NC-4.0, CC-BY-ND-4.0 and CC-BY-NC-SA-4.0; CC0-1.0 identifies the Creative Commons Zero public-domain dedication.
- On the SPDX License List, CC-BY-4.0, CC-BY-SA-4.0 and CC0-1.0 are marked FSF Free/Libre but not OSI Approved, while CC-BY-NC-4.0 and CC-BY-ND-4.0 carry neither mark.
- SPDX identifiers for data and fonts include ODbL-1.0 (Open Data Commons Open Database License v1.0) and OFL-1.1 (SIL Open Font License 1.1).
- SPDX release 3.0 replaced GNU licence identifiers with explicit "-only" and "-or-later" forms, such as GPL-3.0-only and GPL-3.0-or-later, and deprecated the old forms such as GPL-3.0 and GPL-2.0+.
- SPDX states it tries never to change licence identifiers, and deprecates one only for a compelling reason; the deprecated table records the list version in which each identifier was deprecated.
- The SPDX License List marks the GNU Free Documentation Licence identifiers GFDL-1.1, GFDL-1.2 and GFDL-1.3 as deprecated since version 3.0.
- The SPDX matching guidelines define what counts as a licence match, and the HTML licence pages show omittable text in blue and replaceable text in red.

## How to apply it here
- Write the Licence line with the exact SPDX identifier when the publisher states a standard licence, for example "MIT" or "CC-BY-4.0", and keep "proprietary (publisher's terms)" or "unconfirmed" otherwise.
- Never upgrade a guess into an identifier: if the page does not state a licence, the note says unconfirmed.
- Treat NC and ND Creative Commons licences as stricter: they restrict commercial use or adapted versions, so link only.
- Use the deprecated table to normalise old identifiers found in older notes, such as GPL-3.0 to GPL-3.0-only.
