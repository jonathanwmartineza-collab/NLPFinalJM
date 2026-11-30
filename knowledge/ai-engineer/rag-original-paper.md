# Retrieval-Augmented Generation (RAG): the original design and results

- Source: Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks (arXiv 2005.11401) — https://arxiv.org/html/2005.11401 (accessed 2026-11-30)
- Publisher: arXiv (Cornell University)
- Licence: arXiv.org perpetual non-exclusive license · Copy in repo: link only

Why this matters for ai-engineer: RAG is the standard answer to "make my AI answer from my documents"; the paper that named it explains the two memories, the retrieval index and the measured gains, including the key point that updating the index updates the knowledge.

## Key facts
- The RAG paper defines Retrieval-Augmented Generation as combining parametric memory (a pre-trained seq2seq model's weights) with non-parametric memory (a dense vector index of documents searched at answer time).
- The original RAG generator was BART-large, a seq2seq transformer of about 400M parameters (406M in the appendix).
- The original RAG retriever was DPR, a bi-encoder with BERT-base query and document encoders of 110M parameters each; only the query encoder was fine-tuned and the document encoder stayed frozen.
- The original RAG index split a December 2018 Wikipedia dump into disjoint 100-word chunks, giving 21M documents, searched with FAISS using an HNSW approximation of Maximum Inner Product Search (MIPS).
- RAG-Sequence uses the same retrieved document to generate the whole answer, while RAG-Token can draw on a different retrieved document for each generated token.
- The original RAG models retrieved k of 5 or 10 documents during training; at test time k was tuned on dev data (for example 15 for RAG-Token and 50 for RAG-Sequence in open-domain QA).
- On Natural Questions, RAG-Sequence scored 44.5 exact match and RAG-Token 44.1, versus 41.5 for the DPR extractive baseline.
- In human evaluation of Jeopardy question generation, RAG was judged more factual than BART in 42.7% of pairs versus 7.1% the other way, and more specific in 37.4% versus 16.8%.
- On FEVER fact verification, RAG came within 4.3% of the state-of-the-art 3-way accuracy without any retrieval supervision.
- The RAG paper's index hot-swapping test showed knowledge can be updated by replacing the index: world-leader questions scored 70% with the matching 2016 index and 68% with the matching 2018 index, but only 12% and 4% with mismatched indices.
- The RAG paper reports that RAG models hallucinate less and generate factually correct text more often than BART alone.

## How to apply it here
- Update an assistant's knowledge by editing and re-indexing the notes, not by changing the model; the hot-swap result is the evidence that this works.
- Keep retrievable chunks short and self-contained (the original used 100-word passages), so a single retrieved unit can answer a question.
- Even with retrieval, the generator can still hallucinate; pair RAG with an instruction to answer only from the passages and a check that citations are present.
