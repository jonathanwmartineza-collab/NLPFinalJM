# NIST AI RMF 1.0: the seven characteristics of trustworthy AI

- Source: AI Risks and Trustworthiness - AIRC (NIST AI Risk Management Framework 1.0, section 3) — https://airc.nist.gov/airmf-resources/airmf/3-sec-characteristics/ (accessed 2026-11-30)
- Publisher: National Institute of Standards and Technology (NIST AI Resource Center)
- Licence: unconfirmed · Copy in repo: link only

Why this matters for red-team-reviewer: when red-teaming an AI feature, a finding is stronger if it names which trustworthiness property failed. The AI RMF gives the official list, definitions and how the properties trade off.

## Key facts
- The NIST AI Risk Management Framework 1.0 lists seven trustworthy AI characteristics: valid and reliable; safe; secure and resilient; accountable and transparent; explainable and interpretable; privacy-enhanced; and fair with harmful bias managed.
- In the NIST AI RMF, valid and reliable is the necessary base for all other trustworthiness characteristics.
- In the NIST AI RMF, accountable and transparent is drawn as spanning all other characteristics, and accountability presupposes transparency.
- The NIST AI RMF defines validation as confirmation, with objective evidence, that requirements for an intended use are met, citing ISO 9000:2015.
- The NIST AI RMF defines reliability as performing as required, without failure, for a given time and conditions, citing ISO/IEC TS 5723:2022.
- The NIST AI RMF says accuracy measures should use realistic, representative test sets and may be broken down by data segment.
- The NIST AI RMF defines robustness or generalisability as keeping performance across varied circumstances, including uses not originally anticipated.
- The NIST AI RMF distinguishes resilience, returning to normal function after an adverse event, from security, which also covers avoiding, responding to and recovering from attacks.
- The NIST AI RMF names three categories of AI bias: systemic, computational and statistical, and human-cognitive, and says each can occur without any discriminatory intent.
- The NIST AI RMF says AI safety risks with potential for serious injury or death call for the most urgent prioritisation.
- The NIST AI RMF recommends being able to shut down, modify or intervene in AI systems that deviate from intended behaviour, and having them degrade safely and gracefully.
- The NIST AI RMF says trustworthiness characteristics trade off, for example interpretability versus privacy and accuracy versus interpretability, and the resolution must be context-specific and justifiable.
- The NIST AI RMF says an AI system's trustworthiness is only as strong as its weakest characteristic.
- The NIST AI RMF says validity and reliability of deployed AI are often assessed through ongoing testing and monitoring, including simulation, in-domain testing and real-time monitoring.

## How to apply it here
- Tag each AI finding with the characteristic it breaks, for example an uncited answer as "valid and reliable" and "accountable and transparent".
- Treat "the model answers fluently" as no evidence of validity; ask for a representative test set with per-category results.
