# Ragas: reference-free metrics for evaluating RAG answers

- Source: Ragas: Automated Evaluation of Retrieval Augmented Generation (arXiv 2309.15217v2) — https://arxiv.org/html/2309.15217v2 (accessed 2026-11-30)
- Publisher: arXiv (Cornell University)
- Licence: CC BY 4.0 (as shown on the arXiv page) · Copy in repo: link only

Why this matters for ai-engineer: measuring whether a docs assistant answers from its sources needs metrics for groundedness, relevance and retrieval focus; Ragas defines three and shows how well they agree with human judges.

## Key facts
- Ragas is a framework for reference-free evaluation of RAG pipelines, meaning its metrics need no human-written reference answers.
- Ragas measures three quality dimensions of a RAG answer: faithfulness, answer relevance and context relevance.
- Ragas faithfulness: an LLM splits the answer into statements, checks each statement against the retrieved context, and scores F = |V| / |S|, the share of statements supported by the context.
- Ragas answer relevance: an LLM writes n questions that the answer would answer, each is embedded, and the score is the average cosine similarity between those questions and the original question.
- Ragas answer relevance deliberately ignores factual correctness and instead penalises incomplete or redundant answers.
- Ragas context relevance: an LLM extracts the context sentences needed to answer the question (or returns "Insufficient Information"), and the score is extracted sentences divided by total context sentences.
- The Ragas paper ran all metric prompts with gpt-3.5-turbo-16k and computed embeddings with text-embedding-ada-002.
- The Ragas WikiEval dataset has 50 questions, one per Wikipedia page about events from 2022 onward, with human labels from two annotators who agreed about 95% on faithfulness and context relevance and about 90% on answer relevance.
- In the Ragas paper, agreement with human pairwise judgements was 0.95 for Ragas faithfulness versus 0.72 for a direct 0 to 10 GPT score and 0.54 for GPT ranking.
- In the Ragas paper, Ragas reached 0.78 on answer relevance and 0.70 on context relevance, versus 0.52 and 0.63 for the direct GPT score.
- The Ragas authors report context relevance as the hardest of the three dimensions to judge automatically.
- The Ragas paper states the framework integrates with llama-index and LangChain.

## How to apply it here
- Use the faithfulness recipe as an offline check on a grounded chatbot: split each answer into claims and count how many are supported by the retrieved notes.
- Track retrieval and generation separately: context relevance tells you if retrieval found focused notes; faithfulness tells you if the model stayed inside them.
- A strong model can act as the offline judge while a small in-browser model generates the answers; never ship judge calls to the browser.
- Keep a fixed question set, including questions the notes do not cover, and rerun it after every change to the notes or the prompt.
