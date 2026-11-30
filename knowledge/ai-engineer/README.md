# Knowledge index: ai-engineer

Read this index first, then the notes that fit the task. Name the notes you used in your answer.

## Quick reference
- Server picks model, effort and max_tokens; browser never does.
- No temperature/prefill/thinking budgets on 5.5 models; effort via output_config.
- Budgets, quotas, kill switch; logs without content; injection tests.

## Notes
- [Prompt caching on the Claude API](prompt-caching.md): when adding or debugging caching, estimating cost, or a usage field stays at 0
- [Embeddings for retrieval (RAG) with Claude](embeddings-for-retrieval.md): when a feature must answer from documents that do not fit in a cached prompt
- [Contextual Retrieval and hybrid RAG (embeddings + BM25 + reranking)](contextual-retrieval-hybrid-rag.md): When designing chunking, hybrid search, chunk count or reranking for RAG.
- [Citations on the Claude API (answers tied to source passages)](citations-api.md): When an answer must show which document passage supports each claim.
- [OWASP LLM01:2025 Prompt Injection (types, impacts, mitigations)](owasp-llm01-prompt-injection.md): When defending an AI feature against users tricking it into ignoring instructions.
- [OWASP LLM08:2025 Vector and Embedding Weaknesses (RAG security)](owasp-llm08-vector-embedding-weaknesses.md): When securing a knowledge base or vector store against leaks and poisoning.
- [OWASP LLM09:2025 Misinformation (hallucination and overreliance)](owasp-llm09-misinformation.md): When reducing wrong-but-credible answers or labelling AI output for users.
- [Lost in the Middle: where to put retrieved passages in a prompt](lost-in-the-middle-long-context.md): When choosing how many retrieved passages to send and in what order.
- [Ragas: reference-free metrics for evaluating RAG answers](ragas-rag-evaluation-metrics.md): When measuring faithfulness and relevance of a docs assistant's answers.
- [Retrieval-Augmented Generation (RAG): the original design and results](rag-original-paper.md): When explaining what RAG is, how it works and why it reduces hallucination.
- [Streaming Claude responses with server-sent events](streaming-messages-sse.md): When building or debugging a streaming chat UI, its events and error recovery.
- [Reducing latency in Claude-powered features](reduce-latency.md): When a chatbot is slow or expensive and needs faster, cheaper answers.
- [Claude API (5.5 models) for web features](../_shared/claude-api-5-5.md)
- [Web and LLM application security](../_shared/llm-and-web-security.md)
- [One-shot prompting](../_shared/one-shot-prompting.md)
- [This website: how to use the experts and where their answers come from](../_shared/this-site-how-answers-work.md): grounded answers, sources, getting started, troubleshooting.
- [This website: privacy note](../_shared/this-site-privacy.md): what stays on the device, what the site stores, the model download.
- [This website: the NLP Lab](../_shared/this-site-nlp-lab.md): what NLTK and spaCy do here and where each runs.
- [This website: the on-device AI models](../_shared/this-site-models.md): Quality and Lite tiers, sizes, licences.

Maintained by the knowledge-curator (source-notes skill). Last reviewed 2026-11-30.
