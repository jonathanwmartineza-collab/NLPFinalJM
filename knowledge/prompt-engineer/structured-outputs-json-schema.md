# Structured outputs: schema-constrained JSON from Claude

- Source: Structured outputs — https://platform.claude.com/docs/en/build-with-claude/structured-outputs (accessed 2026-11-30)
- Publisher: Anthropic
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for prompt-engineer: asking for "JSON only" in a prompt still produces broken or incomplete JSON sometimes; Anthropic's structured outputs feature constrains decoding to a schema, and its documented limits shape how a schema should be written.

## Key facts
- Claude structured outputs come in two parts: JSON outputs, set with output_config.format and type "json_schema", and strict tool use, set with strict true on a tool to validate tool names and inputs.
- Claude structured outputs use constrained decoding, which Anthropic says guarantees valid JSON, required fields and correct types, so no retries are needed for schema violations.
- With Claude structured outputs, every object must set additionalProperties to false, so the model can only return the keys listed; an object with no listed properties can only come back as an empty object.
- When keys are not known in advance, the structured outputs docs recommend an array of objects with "key" and "value" fields instead of a free-form map.
- Claude structured outputs do not support recursive schemas, oneOf (use anyOf), not, numeric constraints such as minimum and maximum, string length constraints, or array minItems other than 0 or 1; unsupported features return a 400 error.
- Anthropic's SDK helpers move unsupported constraints (for example minimum 100) into the field description and still validate the response against the original schema in code.
- Claude structured outputs list required properties first and optional ones after, each in schema order; mark every property required if output order matters.
- Claude structured outputs do not guarantee capitalisation of enum and const strings, so enum values should be compared case-insensitively and should never differ only by case.
- Claude structured outputs can still fail to match the schema on a safety refusal (stop_reason "refusal") or when output is cut off at max_tokens (stop_reason "max_tokens").
- Anthropic's docs warn that a schema property asking for step-by-step reasoning may trigger a reasoning_extraction refusal; ask for a short explanation instead.
- Claude structured outputs limits per request: 20 strict tools, 24 optional parameters in total, and 16 parameters with union types; overly complex schemas fail with "Schema is too complex for compilation" or a 180-second compile timeout.
- Claude structured outputs compile each schema into a grammar cached for 24 hours from last use; the first request with a new schema has extra latency, and changing output_config.format invalidates the prompt cache.
- Claude structured outputs are incompatible with Citations (400 error) and with assistant message prefill.

## How to apply it here
- Keep output schemas flat with few optional fields; each optional parameter roughly doubles part of the grammar's state space according to the docs.
- When answers must carry citations, use the Citations "field: value" line pattern rather than a JSON schema, because the two features cannot be combined.
- In-browser models have no constrained decoding by default, so validate any JSON they return in code and keep a fallback for parse failures.
