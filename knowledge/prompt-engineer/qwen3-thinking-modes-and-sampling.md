# Prompting Qwen3-4B: thinking modes, sampling and output format

- Source: Qwen/Qwen3-4B model card — https://huggingface.co/Qwen/Qwen3-4B (accessed 2026-11-30)
- Publisher: Qwen team (Alibaba Cloud), hosted on Hugging Face
- Licence: unconfirmed for the card text (the model weights are listed as Apache-2.0 in this repo's model registry) · Copy in repo: link only

Why this matters for prompt-engineer: Qwen3-4B is one of the small open models this site runs in the browser; its official card says how thinking mode, sampling settings and chat history must be handled for good answers.

## Key facts
- Qwen3-4B has 4.0B parameters (3.6B non-embedding), 36 layers, grouped-query attention with 32 query heads and 8 key-value heads, and a native context length of 32,768 tokens (131,072 with YaRN scaling).
- Qwen3 supports switching between a thinking mode (for complex reasoning, math and code) and a non-thinking mode (for efficient general dialogue) within one model.
- Qwen3 thinking mode is on by default; it is controlled by the enable_thinking argument of the chat template, and in thinking mode the model writes its reasoning inside a think block before the final answer.
- Setting enable_thinking to false is a hard switch: Qwen3 then produces no think content and no think block, matching the behaviour of the earlier Qwen2.5-Instruct models.
- When enable_thinking is true, Qwen3 accepts soft switches /think and /no_think in user or system messages, and follows the most recent one in a multi-turn conversation.
- With enable_thinking true and /no_think used, Qwen3 still emits a think block for API compatibility, but its content may be empty; with enable_thinking false, the soft switches have no effect.
- The Qwen3-4B card recommends temperature 0.6, TopP 0.95, TopK 20 and MinP 0 for thinking mode, and warns against greedy decoding there because it can cause degraded output and endless repetition.
- The Qwen3-4B card recommends temperature 0.7, TopP 0.8, TopK 20 and MinP 0 for non-thinking mode.
- To reduce endless repetition, the Qwen3-4B card suggests presence_penalty between 0 and 2 (1.5 when repetition is severe), noting higher values may cause language mixing and a slight quality drop.
- The Qwen3-4B card recommends standardising output with explicit format instructions, for example asking for the choice letter in an "answer" JSON field for multiple-choice questions.
- The Qwen3-4B card says multi-turn history should include only the model's final answers, not its earlier thinking content.
- The Qwen3-4B card advises enabling YaRN scaling only when long contexts are needed, because the static scaling used by common frameworks can hurt performance on shorter texts.

## How to apply it here
- With a 4,096-token browser budget, non-thinking mode keeps the whole budget for retrieved notes and the answer; this repo's model registry already sends enable_thinking false for Qwen3-4B.
- Use the non-thinking sampling values (temperature 0.7, TopP 0.8, TopK 20) as the starting point, and only lower temperature after testing for repetition.
- Strip any think block from stored chat history before the next turn.
- Ask for a fixed output shape (for example one answer line plus source numbers) so the page can check the format in code.
