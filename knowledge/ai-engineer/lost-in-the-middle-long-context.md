# Lost in the Middle: where to put retrieved passages in a prompt

- Source: Lost in the Middle: How Language Models Use Long Contexts (TACL vol. 12, 2024) — https://aclanthology.org/2024.tacl-1.9.pdf (accessed 2026-11-30)
- Publisher: Association for Computational Linguistics (Transactions of the ACL)
- Licence: CC BY 4.0 (as stated in the paper) · Copy in repo: link only

Why this matters for ai-engineer: when retrieved chunks are packed into a prompt, their order and count change answer accuracy; this paper measures that effect and shows that more retrieved text is not automatically better.

## Key facts
- The Lost in the Middle paper (TACL 2024) found a U-shaped accuracy curve: language models use relevant information best when it sits at the start or end of the input, and worst when it sits in the middle.
- In the Lost in the Middle multi-document QA test, GPT-3.5-Turbo's accuracy dropped by more than 20 points when the answer document moved to the middle of the context.
- In the Lost in the Middle 20- and 30-document settings, GPT-3.5-Turbo's worst-position accuracy fell below its closed-book accuracy of 56.1%, meaning badly placed retrieved context did worse than no context at all.
- The Lost in the Middle multi-document QA setup used 2,655 NaturalQuestions-Open queries, Wikipedia passages of at most 100 tokens, one answer-bearing passage plus distractors, and inputs of 10, 20 and 30 documents.
- The Lost in the Middle paper found extended-context model variants (for example GPT-3.5-Turbo 16K versus 4K) performed nearly identically when the input fit both windows, so a longer window does not mean better use of context.
- The Lost in the Middle key-value retrieval task used JSON objects of random 128-bit UUID pairs (75, 140 and 300 pairs) to test pure lookup from long inputs.
- Query-aware contextualization in the Lost in the Middle paper (placing the question both before and after the documents) made key-value retrieval near-perfect but barely changed the U-shape in multi-document QA.
- The Lost in the Middle paper found instruction-tuned MPT-30B-Instruct and base MPT-30B both show the U-shape; instruction tuning narrowed the best-to-worst gap from nearly 10% to around 4%.
- In the Lost in the Middle results, Llama-2 7B showed only recency bias, while the 13B and 70B Llama-2 models showed the full U-shape.
- In the Lost in the Middle open-domain QA case study, reader accuracy saturated long before retriever recall: going from 20 to 50 retrieved documents added only about 1.5% for GPT-3.5-Turbo and about 1% for Claude-1.3.
- The Lost in the Middle authors suggest reranking so the most relevant documents come first, or truncating the ranked list, rather than adding more retrieved documents.

## How to apply it here
- Put the highest-scoring retrieved passage first (or last, right before the question) instead of in the middle of the prompt.
- With a small context window, pass a few strong passages rather than many weak ones; measure accuracy at 3, 5 and 8 passages before choosing.
- Repeat the question after the passages; it is cheap and helps lookup-style questions.
- Do not assume a model with a longer window will use a long prompt well; test with the answer placed at different positions.
