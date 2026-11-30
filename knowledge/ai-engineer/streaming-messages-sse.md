# Streaming Claude responses with server-sent events

- Source: Streaming messages — https://platform.claude.com/docs/en/build-with-claude/streaming (accessed 2026-11-30)
- Publisher: Anthropic
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for ai-engineer: streaming is the main way to make a chat feature feel fast, and a correct client must handle the full event flow, pings, mid-stream errors and recovery after a dropped connection.

## Key facts
- The Claude Messages API streams a response when the request sets "stream": true, delivering it incrementally as server-sent events (SSE).
- A Claude stream's event flow is: message_start (a Message with empty content), then for each content block a content_block_start, any number of content_block_delta events and a content_block_stop, then one or more message_delta events, then message_stop.
- Each Claude streaming content block has an index matching its position in the final Message content array; some blocks, such as redacted_thinking and server tool results, arrive whole with no deltas.
- Claude streams may contain any number of ping events, and new event types may be added under the versioning policy, so clients must ignore unknown event types gracefully.
- A Claude stream can carry an error event mid-response, for example overloaded_error, which corresponds to HTTP 529 in a non-streaming request; with the SDK, the stream ends and the reading code receives an error instead.
- Claude text arrives as text_delta deltas; tool_use input arrives as input_json_delta partial JSON strings that should be accumulated and parsed once content_block_stop arrives.
- By default the Claude API buffers each tool input key and value until complete, so there can be pauses between tool-input streaming events.
- Thinking content streams as thinking_delta events followed by a signature_delta just before content_block_stop; with display set to "omitted", no thinking text is streamed.
- The Claude SDK's stream helper with get_final_message() streams internally but returns the complete Message; the docs say the SDK requires streaming for large max_tokens values to avoid HTTP timeouts.
- Claude stream recovery for 4.5 models and earlier: save the partial response, send it as the start of a new assistant message, and resume streaming.
- Claude stream recovery for 4.6 and later models: save the partial response and send a new user message containing it with an instruction to continue from where it stopped, instead of an assistant prefill.
- Tool use and thinking blocks cannot be partially recovered after a dropped Claude stream; resuming is only possible from the most recent text block.

## How to apply it here
- Render text_delta chunks as they arrive and show a stop control; perceived speed matters more than total time.
- Handle the error event and the network drop as separate cases, and keep the partial answer on screen rather than discarding it.
- Proxy the stream through a server function that holds the key; the browser should only ever see the relayed text events.
- In-browser engines stream too; the same UI rules (incremental render, stop button, keep partial text on error) apply.
