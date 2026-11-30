# CVSS v4.0: scoring the severity of a finding

- Source: CVSS v4.0 Specification Document — https://www.first.org/cvss/v4.0/specification-document (accessed 2026-11-30)
- Publisher: FIRST (Forum of Incident Response and Security Teams)
- Licence: free public use under FIRST's terms (attribution to FIRST required; score and vector must be published together) · Copy in repo: link only

Why this matters for red-team-reviewer: severity labels on findings must be defensible. CVSS v4.0 is the standard scale for rating a security finding, and its rules say what a valid score must include.

## Key facts
- CVSS v4.0 has four metric groups: Base, Threat, Environmental and Supplemental; scores range from 0.0 to 10.0.
- CVSS v4.0 names scores by the groups used: CVSS-B (Base only), CVSS-BT (Base and Threat), CVSS-BE (Base and Environmental) and CVSS-BTE (all three).
- CVSS v4.0 qualitative severity ratings are None 0.0, Low 0.1 to 3.9, Medium 4.0 to 6.9, High 7.0 to 8.9 and Critical 9.0 to 10.0.
- CVSS v4.0 Base exploitability metrics are Attack Vector (Network, Adjacent, Local, Physical), Attack Complexity (Low, High), Attack Requirements (None, Present), Privileges Required (None, Low, High) and User Interaction (None, Passive, Active).
- CVSS v4.0 added the Attack Requirements metric for deployment or execution conditions an attack depends on, such as a race condition or an on-path position.
- CVSS v4.0 scores impact separately for the Vulnerable System (VC, VI, VA) and Subsequent Systems (SC, SI, SA), each as High, Low or None.
- The CVSS v4.0 Threat metric Exploit Maturity takes the values Not Defined, Attacked, Proof-of-Concept and Unreported.
- CVSS v4.0 Supplemental metrics (Safety, Automatable, Recovery, Value Density, Vulnerability Response Effort, Provider Urgency) add context but do not change the score.
- CVSS v4.0 Base metrics are assessed assuming the attacker has perfect knowledge of the vulnerability.
- The CVSS v4.0 specification says regulatory requirements, number of customers affected and reputational impact are outside the scope of CVSS.
- A CVSS v4.0 vector string starts with CVSS:4.0, lists metrics as abbreviation:value separated by slashes in a fixed order, and a metric may not appear twice.
- A CVSS v4.0 vector must contain all eleven Base metrics; omitting one, such as VA, makes the vector invalid, while Threat, Environmental and Supplemental metrics default to Not Defined.
- FIRST requires anyone publishing CVSS data to give both the score and the vector string.
- The CVSS v4.0 specification document is version 1.2, dated 2024-06-18.

## How to apply it here
- When a finding needs a numeric severity, give the CVSS-B score with its full vector, not the number alone.
- Keep business factors such as reputation or legal exposure in the release-gate rationale, since CVSS deliberately leaves them out.
- For LLM misbehaviour that is not a software vulnerability, say CVSS does not apply rather than forcing a score.
