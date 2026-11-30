# Prompt design strategies from Google's Gemini API guide

- Source: Prompt design strategies (Gemini API) — https://ai.google.dev/gemini-api/docs/prompting-strategies (accessed 2026-11-30; served from aistudio.google.com/docs/prompting-strategies)
- Publisher: Google
- Licence: unconfirmed · Copy in repo: link only

Why this matters for prompt-engineer: a second model provider's official guide confirms which prompting rules are general (examples, structure, grounding, order) rather than specific to one model family, which matters when prompts must work on small open models too.

## Key facts
- Google's Gemini prompt guide classifies prompt inputs as question input, task input, entity input (something the model operates on) and completion input (partial content the model continues).
- Google's Gemini prompt guide recommends always including few-shot examples, says prompts without them are likely less effective, and notes clear examples can replace some instructions.
- Google's Gemini prompt guide warns that too many few-shot examples can make the model overfit its responses to the examples, so the number of examples needs experimenting.
- Google's Gemini prompt guide says few-shot examples must share identical structure and formatting, including XML tags, whitespace, newlines and example separators, or responses may take unwanted formats.
- For grounded answers, Google's Gemini prompt guide shows supplying the reference text in the prompt with an instruction to answer using only that text.
- Google's Gemini prompt guide lists three ways to break down complex prompts: one prompt per instruction, chained prompts where each output feeds the next, and parallel tasks whose results are aggregated.
- Google's Gemini prompt guide states a token is roughly four characters and 100 tokens correspond to roughly 60 to 80 words.
- Google's Gemini prompt guide defines topK 1 as greedy decoding and topP as sampling from the most probable tokens until their probabilities sum to the topP value (default 0.95); a temperature of 0 always picks the most probable token.
- Google's Gemini prompt guide says Gemini 4 and Gemini 3.6+ models ignore custom temperature, top_p and top_k values and return deprecation warnings, so those parameters should be removed for those models.
- Google's Gemini prompt guide suggests iterating by rephrasing, switching to an analogous task (for example turning a categorisation into a multiple-choice question), and changing the order of examples, context and input.
- For long contexts, Google's Gemini prompt guide says to supply all context first, put the specific question at the very end, and bridge with a phrase such as "Based on the information above".
- Google's Gemini prompt guide advises clear delimiters (XML-style tags or Markdown headings), using one format consistently within a prompt, and putting role, key constraints and output format in the system instruction or at the start.
- Google's Gemini prompt guide offers a strictly grounded system-instruction pattern: rely only on facts in the provided context, do not infer, and state that the information is not available when the answer is not written there.

## How to apply it here
- Turn free-form classification or routing into a multiple-choice prompt with listed options; small models stay inside the options more reliably.
- Keep every example in identical format, and test both fewer and more examples rather than assuming more is better.
- In a retrieval prompt, place the notes first, the question last, and tell the model what to say when the notes do not contain the answer.
- Check which sampling parameters each target model actually honours before tuning them.
