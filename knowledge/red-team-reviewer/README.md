# Knowledge index: red-team-reviewer

Read this index first, then the notes that fit the task. Name the notes you used in your answer.

## Quick reference
- Score every requirement pass/partial/fail/NOT RUN with evidence.
- Open screenshots before judging visuals.
- Blockers: unsafe, broken core flow, secret exposure, legal risk, a11y failure on a core path.

## Notes
- [OWASP Top 10 for LLM applications: review checklist](owasp-llm-top-10.md): when attacking any LLM feature at a release or security gate
- [NIST AI 600-1: generative AI risks and test actions](nist-genai-profile.md): when running the pre-mortem or citing a recognised test action in a finding
- [Indirect prompt injection: the attack taxonomy for LLM-integrated apps](indirect-prompt-injection-paper.md): When red-teaming an LLM that reads web pages, files or retrieved notes.
- [HarmBench: how to measure an LLM red-team result fairly](harmbench-red-team-evaluation.md): When judging if a jailbreak or refusal test result is credible.
- [Google SRE: reliable product launches and the launch checklist](google-sre-reliable-launches.md): When asked if an app is ready to ship or reviewing a launch plan.
- [CVSS v4.0: scoring the severity of a finding](cvss-v4-severity-scoring.md): When giving a security finding a severity score and vector.
- [GCG adversarial suffixes: automated jailbreaks that transfer between models](gcg-adversarial-suffix-attacks.md): When asked whether safety-tuned open models can be jailbroken.
- [Human red teaming of language models: methods, scaling and lessons](red-teaming-lms-to-reduce-harms.md): When planning or judging a human red-team exercise on a chatbot.
- [NIST SSDF (SP 800-218): secure development practices to review against](nist-ssdf-sp-800-218.md): When reviewing a release process against secure-development practices.
- [OWASP ASVS 5.0: verification levels and how to cite requirements](owasp-asvs-5-levels.md): When setting the security bar (ASVS level) for a release review.
- [NIST AI RMF 1.0: the seven characteristics of trustworthy AI](nist-ai-rmf-trustworthiness.md): When naming which trustworthy-AI property an AI finding breaks.
- [Blameless postmortems: when to write one and how to review it](google-sre-postmortem-culture.md): When writing blameless findings or reviewing an incident write-up.
- [Web and LLM application security](../_shared/llm-and-web-security.md)
- [WCAG 2.2 AA essentials](../_shared/wcag-22-essentials.md)
- [Testing and evidence](../_shared/testing-and-evidence.md)
- [This website: how to use the experts and where their answers come from](../_shared/this-site-how-answers-work.md): grounded answers, sources, getting started, troubleshooting.
- [This website: privacy note](../_shared/this-site-privacy.md): what stays on the device, what the site stores, the model download.
- [This website: the NLP Lab](../_shared/this-site-nlp-lab.md): what NLTK and spaCy do here and where each runs.
- [This website: the on-device AI models](../_shared/this-site-models.md): Quality and Lite tiers, sizes, licences.

Maintained by the knowledge-curator (source-notes skill). Last reviewed 2026-11-30.
