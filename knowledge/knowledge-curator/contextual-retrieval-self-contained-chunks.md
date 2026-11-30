# Retrieval-friendly writing: why each chunk must carry its own context

- Source: Contextual retrieval in AI systems — https://www.anthropic.com/research/contextual-retrieval (accessed 2026-11-30; requested at anthropic.com/news/contextual-retrieval and redirected; published 2024-09-19)
- Publisher: Anthropic
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for knowledge-curator: the site answers by retrieving single bullets from notes; Anthropic's measurements show that chunks which lack their own context are retrieved less reliably, which is the evidence behind writing every bullet so it names its subject and stands alone.

## Key facts
- Retrieval-Augmented Generation (RAG) retrieves relevant information from a knowledge base and appends it to the user's prompt; Anthropic notes traditional RAG removes context when encoding chunks, so relevant information is often not retrieved.
- Anthropic says that if a knowledge base is smaller than 200,000 tokens (about 500 pages), the whole knowledge base can simply be put in the prompt with no RAG needed.
- A standard RAG pipeline splits the corpus into chunks of usually no more than a few hundred tokens, embeds them, and at query time adds the most similar chunks to the prompt.
- BM25 (Best Matching 25) is a lexical ranking function built on TF-IDF that accounts for document length and saturates term frequency; Anthropic says it is especially effective for queries with unique identifiers or technical terms.
- Anthropic's example of BM25 beating embeddings: a query for the error code "TS-999" may get general error-code content from embeddings, while BM25 finds the exact string.
- Anthropic's example of a context-poor chunk: "The company's revenue grew by 3%" cannot be matched to a question about one named company and quarter because the chunk names neither.
- Contextual Retrieval prepends a short chunk-specific explanation, usually 50 to 100 tokens, to each chunk before embedding it and before building the BM25 index.
- Anthropic measured that Contextual Embeddings cut the top-20-chunk retrieval failure rate by 35% (5.7% to 3.7%), and adding Contextual BM25 cut it by 49% (5.7% to 2.9%).
- Anthropic measured that adding a reranking step (top 150 candidates reranked to the top 20) cut the top-20-chunk retrieval failure rate by 67% (5.7% to 1.9%).
- Anthropic's evaluation metric was 1 minus recall@20, the share of relevant documents not retrieved within the top 20 chunks, across codebases, fiction, arXiv papers and science papers.
- Anthropic reports that embeddings plus BM25 beat embeddings alone, and that passing 20 chunks worked better than 10 or 5 in its tests, while warning that more context can also distract a model.
- Anthropic says adding generic document summaries to chunks gave very limited gains in its experiments, unlike chunk-specific context.
- Anthropic lists chunk size, chunk boundaries and chunk overlap as choices that affect retrieval performance, and advises always running evaluations.

## How to apply it here
- Write each bullet as its own chunk: name the product, standard or version inside the bullet, because a bullet that says "it" cannot be retrieved for a question that names the subject.
- Keep exact identifiers (API names, criterion numbers, version numbers) in the bullet text so lexical matching can find them.
- Prefer a few precise bullets per question over long paragraphs; small models have tight context windows and extra text distracts.
- Test retrieval with real visitor questions and count misses before and after rewriting a note.
