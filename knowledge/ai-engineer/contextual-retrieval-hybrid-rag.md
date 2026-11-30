# Contextual Retrieval and hybrid RAG (embeddings + BM25 + reranking)

- Source: Contextual retrieval in AI systems — https://www.anthropic.com/research/contextual-retrieval (accessed 2026-11-30)
- Publisher: Anthropic
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for ai-engineer: an "answer from my docs" feature lives or dies on the retrieval step, and this article gives measured numbers for chunking, hybrid search, chunk count and reranking that can be used to design and justify a RAG pipeline.

## Key facts
- Anthropic's Contextual Retrieval article says a knowledge base under about 200,000 tokens (roughly 500 pages) can simply be placed whole in the prompt, with no RAG needed, when the model's context window allows it.
- A standard RAG pipeline, per Anthropic's Contextual Retrieval article, splits the corpus into chunks of usually no more than a few hundred tokens, embeds each chunk, stores the vectors, and at query time adds the most similar chunks to the prompt.
- BM25 (Best Matching 25) is a lexical ranking function built on TF-IDF that adds document-length normalisation and term-frequency saturation; it finds exact identifiers such as an error code "TS-999" that embedding search can miss.
- Hybrid retrieval as described by Anthropic runs BM25 and embedding search separately, then merges and deduplicates the two result lists with rank fusion before passing the top-K chunks to the model.
- Contextual Retrieval prepends a short chunk-specific context (usually 50 to 100 tokens, written by a model that sees the whole document) to each chunk before embedding it and before building the BM25 index.
- Contextual Embeddings alone cut the top-20 retrieval failure rate (1 minus recall@20) by 35%, from 5.7% to 3.7%, averaged across codebases, fiction, arXiv and science-paper datasets.
- Contextual Embeddings plus Contextual BM25 cut the top-20 retrieval failure rate by 49%, from 5.7% to 2.9%.
- Adding a reranking step (retrieve top 150, rerank, keep top 20) to contextual embeddings plus contextual BM25 cut the top-20 retrieval failure rate by 67%, from 5.7% to 1.9%.
- Anthropic tested passing 5, 10 and 20 chunks to the model and found 20 chunks performed best of the three, while warning that more retrieved text can also distract the model.
- Reranking adds runtime latency and cost even though the reranker scores chunks in parallel, so the number of chunks reranked is a trade-off to tune per use case.
- Anthropic reported very limited gains from prepending generic document summaries to chunks and low performance from summary-based indexing, compared with chunk-specific context.
- With prompt caching, Anthropic estimated the one-time cost of generating chunk contexts at $1.02 per million document tokens (assuming 800-token chunks and 8k-token documents).
- Anthropic's Contextual Retrieval summary: embeddings plus BM25 beats embeddings alone, adding context to chunks helps a lot, reranking beats no reranking, and the gains stack.

## How to apply it here
- For a small per-agent knowledge base, hybrid lexical search (BM25-style scoring) is a cheap first step that catches exact names, numbers and API identifiers that a pure embedding search can miss.
- Write each retrievable unit so it carries its own context (name the subject, standard and version inside the text), which is the same idea as Contextual Retrieval applied by hand.
- Measure retrieval separately from generation: keep a question set with the expected source chunk and track recall@K before and after any chunking or ranking change.
- Within a small context window, test how many chunks the model can use before extra text starts to distract it, rather than copying the top-20 figure.
