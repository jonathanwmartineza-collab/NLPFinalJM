# NIST SSDF (SP 800-218): secure development practices to review against

- Source: Secure Software Development Framework (SSDF) Version 1.1: Recommendations for Mitigating the Risk of Software Vulnerabilities (NIST SP 800-218) — https://nvlpubs.nist.gov/nistpubs/specialpublications/nist.sp.800-218.pdf (accessed 2026-11-30)
- Publisher: National Institute of Standards and Technology (NIST)
- Licence: not subject to copyright in the United States, attribution to NIST appreciated (as stated in the publication) · Copy in repo: link only

Why this matters for red-team-reviewer: when judging whether a release process is trustworthy, the SSDF gives a recognised list of practices with IDs, so a finding can say exactly which practice is missing.

## Key facts
- NIST SP 800-218 is the Secure Software Development Framework (SSDF) Version 1.1, published February 2022.
- The SSDF groups its practices into four groups: Prepare the Organization (PO), Protect the Software (PS), Produce Well-Secured Software (PW) and Respond to Vulnerabilities (RV).
- SSDF Prepare the Organization practices are PO.1 define security requirements, PO.2 roles and responsibilities, PO.3 supporting toolchains, PO.4 criteria for security checks and PO.5 secure development environments.
- SSDF Protect the Software practices are PS.1 protect all forms of code from unauthorised access and tampering, PS.2 provide a way to verify release integrity and PS.3 archive and protect each release.
- SSDF PW.1 is design software to meet security requirements and mitigate risks, and PW.2 is review the design against security requirements and risk information.
- SSDF PW.4 is reuse existing well-secured software instead of duplicating functionality; PW.3 was moved into PW.4.
- SSDF PW.5 is follow secure coding practices, and PW.6 is configure compilation, interpreter and build processes to improve executable security.
- SSDF PW.7 is review or analyse human-readable code for vulnerabilities, and PW.8 is test executable code to find vulnerabilities that earlier reviews missed.
- SSDF PW.9 is configure software to have secure settings by default.
- SSDF Respond to Vulnerabilities practices are RV.1 identify and confirm vulnerabilities continuously, RV.2 assess, prioritise and remediate, and RV.3 analyse vulnerabilities to find root causes.
- SSDF task RV.2.2 covers planning risk responses such as remediation or explicit risk acceptance.
- Each SSDF practice has a name and identifier, an explanation, tasks, notional implementation examples and references to other secure-development documents.
- NIST says the SSDF focuses on outcomes rather than tools, and is not intended as a checklist to follow.
- The SSDF is written for both software producers and software acquirers, and maps its practices to Executive Order 14028.

## How to apply it here
- In a release review, cite the SSDF ID for each process gap, for example "no integrity check of release artefacts (PS.2)".
- Accepted risks should be written down with an owner, matching RV.2.2, rather than left as silent known issues.
- Ask for root-cause notes (RV.3) on repeat defects before signing off a release.
