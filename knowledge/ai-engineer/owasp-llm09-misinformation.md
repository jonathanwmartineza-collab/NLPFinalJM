# OWASP LLM09:2025 Misinformation (hallucination and overreliance)

- Source: LLM09:2025 Misinformation — https://genai.owasp.org/llmrisk/llm092025-misinformation/ (accessed 2026-11-30)
- Publisher: OWASP Gen AI Security Project
- Licence: unconfirmed · Copy in repo: link only

Why this matters for ai-engineer: an assistant that must not guess needs a threat model for wrong-but-credible answers; OWASP LLM09 frames hallucination as a security risk and lists the controls, from RAG to UI labelling.

## Key facts
- OWASP LLM09:2025 defines misinformation as an LLM producing false or misleading information that appears credible, which can lead to security breaches, reputational damage and legal liability.
- OWASP LLM09:2025 names hallucination as a major cause of misinformation: the model fills gaps in its training data with statistical patterns and produces answers that sound correct but are unfounded.
- OWASP LLM09:2025 notes hallucination is not the only cause of misinformation; biases in training data and incomplete information also contribute.
- OWASP LLM09:2025 defines overreliance as users placing excessive trust in LLM output without verifying it, which makes misinformation more damaging.
- OWASP LLM09:2025 lists four common risk examples: factual inaccuracies, unsupported claims, misrepresentation of expertise, and unsafe code generation such as suggesting insecure or non-existent libraries.
- OWASP LLM09:2025 cites the case of an airline chatbot that gave travellers wrong information, after which the airline was successfully sued.
- OWASP LLM09:2025 mitigation 1 is Retrieval-Augmented Generation: retrieve relevant, verified information from trusted external sources at generation time to reduce hallucination.
- OWASP LLM09:2025 mitigation 2 mentions fine-tuning, parameter-efficient tuning (PET) and chain-of-thought prompting as ways to reduce misinformation.
- OWASP LLM09:2025 mitigations 3 and 4: encourage users to cross-check outputs against trusted sources, add trained human oversight for critical content, and validate key outputs automatically.
- OWASP LLM09:2025 mitigation 5, risk communication: identify the possible harms of generated content and tell users clearly about its limits, including the potential for misinformation.
- OWASP LLM09:2025 mitigation 7, user interface design: clearly label AI-generated content, inform users about reliability limits, and state the intended field of use.
- OWASP LLM09:2025 scenario 1 describes attackers registering malicious packages under library names that coding assistants commonly hallucinate, so developers install them.

## How to apply it here
- Show the source note and URL beside every answer so visitors can cross-check it; this addresses both hallucination and overreliance.
- When retrieval finds nothing relevant, show a fixed "not covered by the notes" message instead of letting the model answer from memory.
- Label answers as AI-generated from curated notes, and state the agent's field of use near the chat box.
- Never let generated code suggest a package name that is not in the retrieved notes without telling the user to verify it in the official registry.
