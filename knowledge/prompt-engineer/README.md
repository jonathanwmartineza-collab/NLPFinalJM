# Knowledge index: prompt-engineer

Read this index first, then the notes that fit the task. Name the notes you used in your answer.

## Quick reference
- Specs a model cannot misread: goal, audience, constraints, format, self-check.
- Evaluate prompts on a fixed set of cases before and after changes.
- Treat user content as data in every system prompt.

## Notes
- [Claude prompting best practices (living reference)](prompting-best-practices.md): when drafting or reviewing any prompt for 5.5 models
- [Success criteria and evals for prompts](success-criteria-and-evals.md): when writing criteria, building a case set or choosing graders
- [Prompting techniques that reduce hallucinations](reduce-hallucinations-grounding.md): When a prompt must answer only from supplied documents and say I don't know.
- [Chain-of-thought prompting: what it is and when it helps](chain-of-thought-prompting.md): When deciding whether to ask a model to reason step by step.
- [Self-consistency: sample several answers and take the majority](self-consistency-decoding.md): When improving reasoning answers or using answer agreement as an eval signal.
- [LLM-as-a-judge: grading prompts with a model, and its biases](llm-as-a-judge-biases.md): When using a model to grade or compare outputs of two prompt versions.
- [Few-shot examples: order, balance and label biases (Calibrate Before Use)](few-shot-example-bias-calibration.md): When choosing, ordering or balancing few-shot examples in a prompt.
- [Prompt design strategies from Google's Gemini API guide](gemini-prompt-design-strategies.md): When applying general prompt structure, examples, ordering and grounding rules.
- [Prompting Qwen3-4B: thinking modes, sampling and output format](qwen3-thinking-modes-and-sampling.md): When writing prompts or settings for Qwen3-4B in the browser.
- [Llama 3.2 prompt format for the lightweight 1B and 3B models](llama-3-2-prompt-format.md): When writing prompts or tool-call formats for Llama-3.2-1B.
- [Structured outputs: schema-constrained JSON from Claude](structured-outputs-json-schema.md): When a prompt must return valid JSON or a schema for tool inputs.
- [OWASP LLM07:2025 System Prompt Leakage (what not to put in a system prompt)](owasp-llm07-system-prompt-leakage.md): When writing a chatbot system prompt and deciding what it may contain.
- [One-shot prompting](../_shared/one-shot-prompting.md)
- [Claude API (5.5 models) for web features](../_shared/claude-api-5-5.md)
- [Web and LLM application security](../_shared/llm-and-web-security.md)
- [This website: how to use the experts and where their answers come from](../_shared/this-site-how-answers-work.md): grounded answers, sources, getting started, troubleshooting.
- [This website: privacy note](../_shared/this-site-privacy.md): what stays on the device, what the site stores, the model download.
- [This website: the NLP Lab](../_shared/this-site-nlp-lab.md): what NLTK and spaCy do here and where each runs.
- [This website: the on-device AI models](../_shared/this-site-models.md): Quality and Lite tiers, sizes, licences.

Maintained by the knowledge-curator (source-notes skill). Last reviewed 2026-11-30.
