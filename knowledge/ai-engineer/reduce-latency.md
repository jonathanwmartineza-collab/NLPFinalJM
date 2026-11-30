# Reducing latency in Claude-powered features

- Source: Reducing latency — https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-latency (accessed 2026-11-30)
- Publisher: Anthropic
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for ai-engineer: "my chatbot is slow and expensive" is a common question; Anthropic's latency guide names the metrics to measure and the three levers that cut both waiting time and token cost.

## Key facts
- Anthropic's Reducing latency guide defines latency as the time a model takes to process a prompt and generate output, influenced by model size, prompt complexity and the serving infrastructure.
- Baseline latency, in Anthropic's terms, is the time to process the prompt and generate the response, without considering input and output tokens per second.
- Time to first token (TTFT) measures the time from sending the prompt to receiving the first generated token, and is the metric that matters most when streaming for a responsive interface.
- Anthropic's first latency lever is choosing the right model; the guide names Claude Haiku 5.5 as the fastest option for speed-critical applications.
- For Claude Haiku 5.5, Anthropic's latency guide says effort is the main control for speed and cost, with output_config effort set to "low" as the cheapest and fastest level, leaving headroom in max_tokens for thinking.
- Anthropic's second latency lever is shortening both prompt and output: fewer tokens processed and generated means a faster response.
- Anthropic's Reducing latency guide advises being clear but concise in prompts, while remembering the model lacks context on the use case and may not infer unstated intent.
- To shorten Claude output, the guide recommends asking directly for concise answers and setting max_tokens as a hard limit on response length.
- Anthropic's third latency lever is streaming, which starts returning output before the full response is complete and improves perceived responsiveness.
- Anthropic's guide notes that balancing prompt clarity, output quality and token count usually needs experimentation, and points to a cookbook that applies one technique at a time while checking quality stays above a threshold.

## How to apply it here
- Measure TTFT and total time on a fixed set of questions before and after each change, and check answer quality on the same set so speed gains do not hide regressions.
- Trim the system prompt and retrieved context to what the question needs; with retrieval, fewer but better passages cut both latency and cost.
- Cap output length in both the prompt ("answer in at most N sentences") and the max_tokens setting.
- For an in-browser model the same levers apply: a smaller model, a shorter prompt, a lower token cap and streaming.
