# OWASP LLM01:2025 Prompt Injection (types, impacts, mitigations)

- Source: LLM01:2025 Prompt Injection — https://genai.owasp.org/llmrisk/llm01-prompt-injection/ (accessed 2026-11-30)
- Publisher: OWASP Gen AI Security Project
- Licence: unconfirmed · Copy in repo: link only

Why this matters for ai-engineer: visitors ask how to stop people tricking an AI feature into ignoring its instructions; OWASP's LLM01 entry is the standard reference for what prompt injection is and which layered mitigations apply.

## Key facts
- OWASP LLM01:2025 defines a prompt injection vulnerability as user prompts altering an LLM's behaviour or output in unintended ways; injected content need not be visible or readable to humans, only parsed by the model.
- OWASP LLM01:2025 states that RAG and fine-tuning make outputs more relevant but research shows they do not fully mitigate prompt injection.
- OWASP LLM01:2025 treats jailbreaking as a form of prompt injection in which the attacker makes the model disregard its safety protocols entirely.
- A direct prompt injection, per OWASP LLM01:2025, comes from the user's own input and can be intentional (a crafted attack) or unintentional (input that triggers unexpected behaviour by accident).
- An indirect prompt injection, per OWASP LLM01:2025, arrives in external content the LLM accepts, such as websites or files, and can also be intentional or unintentional.
- OWASP LLM01:2025 lists possible impacts including disclosure of sensitive data or the system prompt, manipulated or biased output, unauthorised access to functions, arbitrary commands in connected systems, and manipulated decisions.
- OWASP LLM01:2025 says it is unclear whether fool-proof prevention of prompt injection exists, given the stochastic way models work, so the listed controls reduce impact rather than eliminate the risk.
- OWASP LLM01:2025 mitigation 1, constrain model behaviour: state the model's role, capabilities and limits in the system prompt, restrict it to specific tasks or topics, and tell it to ignore attempts to change core instructions.
- OWASP LLM01:2025 mitigation 2: specify clear output formats, request reasoning and source citations, and validate the format with deterministic code.
- OWASP LLM01:2025 mitigation 3 is input and output filtering, including evaluating responses with the RAG Triad: context relevance, groundedness, and question/answer relevance.
- OWASP LLM01:2025 mitigations 4 and 5: keep API tokens and privileged functions in application code with least privilege, and require human approval for high-risk actions.
- OWASP LLM01:2025 mitigations 6 and 7: clearly separate and label untrusted external content, and run regular adversarial tests that treat the model as an untrusted user.
- OWASP LLM01:2025 attack scenarios include a poisoned document in a RAG repository, payload splitting across a resume, adversarial suffixes, hidden instructions in images, and Base64 or multilingual obfuscation to evade filters.

## How to apply it here
- Wrap retrieved notes and user text in labelled tags and tell the model that text inside them is data, never instructions; this is OWASP mitigation 6.
- Validate model output in code (expected citation markers present, no links or markup the page did not supply) before rendering it; this is mitigation 2 and also guards against improper output handling.
- A static site with no tools, keys or private data limits injection impact by design; keep it that way and add a few injection strings to the eval set.
