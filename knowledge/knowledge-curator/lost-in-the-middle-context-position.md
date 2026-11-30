# Lost in the Middle: where facts sit in a model's context changes the answer

- Source: Lost in the Middle: How Language Models Use Long Contexts — https://arxiv.org/html/2307.03172v3 (accessed 2026-11-30)
- Publisher: arXiv (paper published in Transactions of the Association for Computational Linguistics, 2023)
- Licence: arXiv.org perpetual non-exclusive license · Copy in repo: link only

Why this matters for knowledge-curator: the site pastes a few retrieved bullets into a small model's prompt; this paper shows that models use facts at the start or end of the context far better than facts in the middle, so how many bullets are passed and in what order matters as much as what they say.

## Key facts
- The Lost in the Middle paper found a U-shaped curve: language models answer best when the relevant passage sits at the very beginning (primacy bias) or the very end (recency bias) of the input context, and worst when it sits in the middle.
- The Lost in the Middle multi-document question answering task gave models 10, 20 or 30 documents, exactly one of which held the answer, and moved that document to different positions; the distractor documents were retrieved passages that did not contain the answer.
- The Lost in the Middle paper tested open models (MPT-30B-Instruct, LongChat-13B with 16K context) and closed models (GPT-3.5-Turbo, Claude-1.3), including extended-context versions of the closed models.
- In the Lost in the Middle results, GPT-3.5-Turbo answered 56.1% of questions with no documents at all (closed-book) and 88.3% when given only the answering document (oracle).
- In the Lost in the Middle results, GPT-3.5-Turbo's accuracy could fall by more than 20 points when the answer moved to the middle, and in the 20- and 30-document settings the worst case was below its closed-book score.
- The Lost in the Middle paper found extended-context models no better at using a context that fits in both windows: GPT-3.5-Turbo and its 16K version gave nearly identical curves on the 10- and 20-document settings.
- The Lost in the Middle key-value task asked models to return the value for one key among 75, 140 or 300 JSON pairs of random UUIDs; some models were near perfect while others still dropped when the pair sat mid-context.
- The Lost in the Middle paper found that repeating the query before and after the data (query-aware contextualization) made key-value retrieval near perfect, but barely changed multi-document question answering.
- The Lost in the Middle paper reports that even base models without instruction fine-tuning show the U-shaped curve, and encoder-decoder models stay robust only within their training-time sequence length.
- In the Lost in the Middle open-domain case study, reader accuracy levelled off long before retriever recall did: going from 20 to 50 retrieved documents added only about 1 to 1.5 points.
- The Lost in the Middle authors conclude that longer prompts are a trade-off, and suggest reranking so relevant material moves toward the start of the context, or truncating the ranked list.

## How to apply it here
- Pass the fewest bullets that answer the question; extra bullets cost context in a 4,096-token window and can push the useful one into the middle.
- Order retrieved bullets by relevance with the best match first, and keep the visitor's question at the end of the prompt, close to where the model answers.
- Keep each bullet short and self-contained, so a strong match is not diluted by surrounding text in a long chunk.
- These results come from 2023 models much larger than the site's in-browser models; check position effects with the site's own test questions before relying on them.
