# OWASP LLM08:2025 Vector and Embedding Weaknesses (RAG security)

- Source: LLM08:2025 Vector and Embedding Weaknesses — https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/ (accessed 2026-11-30)
- Publisher: OWASP Gen AI Security Project
- Licence: unconfirmed · Copy in repo: link only

Why this matters for ai-engineer: any retrieval feature adds a knowledge store that can leak, be poisoned or conflict with itself; OWASP LLM08 names those risks and the controls for them.

## Key facts
- OWASP LLM08:2025 covers weaknesses in how vectors and embeddings are generated, stored or retrieved in RAG systems, which can be exploited to inject harmful content, manipulate outputs or access sensitive information.
- OWASP LLM08:2025 risk 1, unauthorised access and data leakage: weak or misaligned access controls on embeddings can let the model retrieve and disclose personal, proprietary or copyrighted content.
- OWASP LLM08:2025 risk 2, cross-context leaks: in multi-tenant setups sharing one vector database, content from one user group can be retrieved for another group's queries.
- OWASP LLM08:2025 describes federation knowledge conflict as retrieved sources contradicting each other, or the model failing to let new retrieved data override knowledge learned in training.
- OWASP LLM08:2025 risk 3, embedding inversion: attackers can invert stored embeddings to recover significant amounts of the source text, so embeddings of private data are themselves sensitive.
- OWASP LLM08:2025 risk 4, data poisoning: poisoned knowledge can come from insiders, prompts, data seeding or unverified data providers, intentionally or not.
- OWASP LLM08:2025 risk 5, behaviour alteration: retrieval augmentation can raise factual accuracy while reducing qualities such as empathy in the model's answers.
- OWASP LLM08:2025 mitigation 1: use permission-aware vector stores with fine-grained access control and strict logical partitioning of datasets between user groups.
- OWASP LLM08:2025 mitigation 2: run validation pipelines on knowledge sources, audit the knowledge base for hidden codes and poisoning, and accept data only from trusted, verified sources.
- OWASP LLM08:2025 mitigation 3: review combined datasets from different sources, and tag and classify knowledge-base data to control access and avoid mismatch errors.
- OWASP LLM08:2025 mitigation 4: keep detailed, immutable logs of retrieval activity to detect suspicious behaviour.
- OWASP LLM08:2025 scenario 1 is a resume with hidden white-on-white text telling a RAG screening system to recommend the candidate; the fix is text extraction that ignores formatting and detects hidden content, plus validation before indexing.

## How to apply it here
- Treat every knowledge note as code: review it before it enters the index, record its source, and reject notes from unverified pages.
- Scan notes for hidden or instruction-like text (for example "ignore previous instructions") as part of the build checks.
- When two notes disagree, prefer surfacing both with their sources over letting the model silently pick one.
- A public, single-tenant static knowledge base avoids cross-tenant leaks, but must still never include private data, because anything indexed can be retrieved and shown.
