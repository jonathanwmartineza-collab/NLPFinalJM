# Qwen3-4B model card: size, context, thinking mode and sampling

- Source: Qwen/Qwen3-4B model card — https://huggingface.co/qwen/Qwen3-4B (accessed 2026-11-30)
- Publisher: Qwen team (Alibaba Cloud), hosted on Hugging Face
- Licence: Apache-2.0 (stated on the model card) · Copy in repo: link only

Why this matters for edge-ai-engineer: Qwen3-4B is one of the small open models a browser chat can run, and its card gives the official settings for thinking mode, sampling and context length.

## Key facts
- Qwen3-4B is released under the Apache-2.0 licence according to its model card.
- Qwen3-4B has 4.0 billion parameters in total, of which 3.6 billion are non-embedding parameters, across 36 layers.
- Qwen3-4B uses grouped-query attention (GQA) with 32 query heads and 8 key-value heads.
- Qwen3-4B has a native context length of 32,768 tokens and 131,072 tokens with YaRN rope scaling (factor 4.0).
- The Qwen3-4B card warns that static YaRN scaling can hurt quality on shorter texts, so YaRN should be enabled only when long context is needed.
- Qwen3-4B thinks by default: with enable_thinking=True the model writes its reasoning inside a think block before the answer.
- Setting enable_thinking=False is a hard switch for Qwen3-4B that turns thinking off, so no think block is generated.
- Qwen3-4B accepts the soft switches /think and /no_think in a user or system message when thinking is enabled; the latest switch wins.
- Qwen3-4B recommended sampling in thinking mode is temperature 0.6, top_p 0.95, top_k 20, min_p 0; greedy decoding is discouraged because it can cause endless repetition.
- Qwen3-4B recommended sampling in non-thinking mode is temperature 0.7, top_p 0.8, top_k 20, min_p 0.
- Qwen3-4B presence_penalty can be set between 0 and 2 to reduce repetition; the card suggests 1.5 for endless repetition but warns of language mixing at high values.
- For multi-turn Qwen3-4B chats, the card says to keep only the final answer in history and drop the thinking content.
- Qwen3-4B supports over 100 languages and dialects, including translation and multilingual instruction following.
- Running Qwen3-4B with Hugging Face transformers needs version 4.51.0 or later; older versions raise KeyError: 'qwen3'.

## How to apply it here
- In a 4,096-token browser window, turn thinking off (enable_thinking false) so reasoning text does not eat the budget for sources and the answer.
- Use the card's non-thinking sampling values as the starting point, then lower temperature for strictly source-based answers and check with evals.
- Strip any think block before saving a turn in chat history, as the card recommends.
