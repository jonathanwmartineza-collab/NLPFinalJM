# OWASP ASVS 5.0: verification levels and how to cite requirements

- Source: What is the ASVS? (OWASP Application Security Verification Standard 5.0.0, official source repository) — https://github.com/OWASP/ASVS/blob/v5.0.0/5.0/en/0x03-What-is-the-ASVS.md (accessed 2026-11-30)
- Publisher: OWASP Foundation (OWASP ASVS project)
- Licence: unconfirmed (not stated on this page) · Copy in repo: link only

Why this matters for red-team-reviewer: "secure enough to ship" needs a stated bar. ASVS gives pass/fail security requirements at three levels, so a review can say which level was targeted and which requirement failed.

## Key facts
- The OWASP Application Security Verification Standard (ASVS) is a set of security requirements for web applications and services, used to design, build, maintain or evaluate secure software.
- ASVS 5.0 requirements are written as "must" statements, and the standard contains no recommendations.
- Each ASVS requirement must have a clear security impact and be verifiable with a pass or fail result.
- ASVS 5.0 has around 350 requirements in 17 chapters, and chapters that do not apply, such as web-frontend chapters for a machine-to-machine API, can be filtered out.
- ASVS 5.0 Level 1 is the minimum baseline, holding about 20% of requirements, focused on first-layer defences against common attacks.
- ASVS 5.0 Level 2 is where most applications should aim; about 50% of requirements are Level 2, so meeting Level 2 means meeting roughly 70% of all requirements.
- ASVS 5.0 Level 3 holds the remaining about 30% of requirements, mainly defence-in-depth and hard-to-implement controls for the highest security needs.
- ASVS levels are chosen by the organisation's own risk analysis, weighing data sensitivity and user expectations against implementation effort.
- ASVS requirement identifiers use the format chapter.section.requirement, such as 1.11.3.
- For durable ASVS references, prefix the version with a lowercase v, such as v5.0.0-1.2.5, because unversioned identifiers point to the latest text and can change.
- An ASVS major release can renumber requirements and a minor release can add or remove them, so both need re-evaluation; a patch release only removes or relaxes requirements.
- ASVS scope is the application and its security outcomes; CI/CD prescriptions, DNS management, backups and functional concerns are out of scope.
- ASVS leaves implementation guidance to other OWASP projects: the Cheat Sheet Series for developers and the Web Security Testing Guide for testers.
- OWASP encourages tailored ASVS forks that drop irrelevant sections, provided traceability is kept and the fork starts from Level 1.

## How to apply it here
- State the target level before a security review; for a static site with no accounts, Level 1 with the irrelevant chapters filtered is a reasonable bar.
- Cite failed requirements with the versioned form so findings stay valid when ASVS is updated.
