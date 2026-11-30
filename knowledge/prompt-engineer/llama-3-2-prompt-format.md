# Llama 3.2 prompt format for the lightweight 1B and 3B models

- Source: Model Cards & Prompt formats — Llama 3.2 — https://dev.meta.ai/llama/docs/model-cards-and-prompt-formats/llama3_2 (accessed 2026-11-30; redirected from www.llama.com/docs/model-cards-and-prompt-formats/llama3_2/)
- Publisher: Meta
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for prompt-engineer: Llama-3.2-1B is the smallest model this site runs in the browser; prompts for it must respect Meta's chat format, roles and tool-calling conventions, and expect less than a larger model can do.

## Key facts
- Llama 3.2 comes as lightweight text models in 1B and 3B sizes (BF16, plus quantized versions) and as vision models in 11B and 90B sizes that take text and images as input.
- Meta's Llama 3.2 page says the lightweight 1B and 3B models share their special tokens, roles and prompt format with the Llama 3.1 text models.
- In the Llama 3.2 chat format, every turn is wrapped as a role header between the start_header_id and end_header_id tokens, followed by the content and an eot_id token; the model's reply also ends with eot_id.
- Llama 3.2 chat prompts begin with the begin_of_text token, and the supported roles are system, user, ipython (tool output returned to the model) and assistant.
- Llama 3.2 lightweight models have no built-in tools such as search or a calculator; they support only custom functions defined in the system prompt or the user prompt.
- For Llama 3.2 1B and 3B tool calling, function definitions are supplied as JSON, either in the system prompt with the question in the user prompt, or all in the user prompt.
- Llama 3.2 lightweight models are asked to return tool calls in a bracketed, Python-style call list, for example a function name with keyword arguments inside square brackets, ending with eot_id.
- Meta's quantized Llama 3.2 1B and 3B models were built only from the instruct versions and have a reduced context length of 8k tokens.
- Llama 3.2 quantized weights use 4-bit groupwise quantization (group size 32) for transformer linear layers, 8-bit per-token dynamic activations, and 8-bit per-channel embeddings and classification layer.
- Meta describes the quantized Llama 3.2 models as faster and lighter with nearly the same accuracy as BF16, and as drop-in replacements compatible with Llama Guard 3.
- For Llama 3.2 vision models, the image tag must come immediately before the text query, and vision models do not support tool calling with combined text and image input.

## How to apply it here
- Let the runtime's chat template build the special tokens; hand-written tokens in a prompt string risk a broken format.
- Keep instructions for a 1B model short, literal and few; put the role, the grounding rule and the output shape in the system message.
- If a feature needs tool-style output from a 1B model, ask for one bracketed call or one JSON object and validate it in code, with a fallback when parsing fails.
- Test every prompt change on the 1B model separately; a prompt that works on a 4B model can fail on 1B.
