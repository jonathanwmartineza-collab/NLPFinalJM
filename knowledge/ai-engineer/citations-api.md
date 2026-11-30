# Citations on the Claude API (answers tied to source passages)

- Source: Citations — https://platform.claude.com/docs/en/build-with-claude/citations (accessed 2026-11-30)
- Publisher: Anthropic
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for ai-engineer: a help-docs assistant that must show where each answer came from can use the Claude API's built-in citations instead of trusting the model to write references by hand.

## Key facts
- The Claude API Citations feature is supported by all active Claude models and is enabled per document block by setting citations.enabled to true.
- A single Claude API request cannot mix documents that have citations enabled with documents that do not.
- Claude Citations cite text only, not images, so a scanned PDF with no extractable text cannot be cited.
- Claude Citations chunk plain-text documents and PDFs into sentences; custom content documents are not chunked further, so each supplied text block is the smallest citable unit.
- Claude Citations location formats: plain text gives a 0-indexed character range (char_location), PDFs give a 1-indexed page range (page_location), custom content gives a 0-indexed block range (content_block_location); all end indices are exclusive.
- In a Claude Citations request, the document's title and context fields are passed to the model but are never cited; the context field can hold metadata as text or stringified JSON.
- The cited_text field in a Claude citation does not count toward output tokens, and is not counted as input tokens when passed back in later turns; enabling citations slightly increases input tokens.
- Claude Citations responses arrive as several text blocks, each with its own citations list holding the cited_text, document_index and document_title.
- The Citations docs warn that prompts demanding only JSON (for example "Return only a JSON object") still succeed but may return few or no citations; ask for one "field: value" line per field instead.
- The Citations docs say the API does not guarantee every extracted field has a value and a citation, so code must check both.
- Claude Citations work with prompt caching, token counting and batch processing; citation blocks themselves cannot be cached, but cache_control can be put on the source document blocks.
- In streaming mode, Claude Citations arrive as citations_delta deltas inside content_block_delta events, one citation per delta, attached to the current text block.

## How to apply it here
- When a feature runs on the Claude API, prefer custom content documents with one note bullet per block, so each citation maps to exactly one retrievable fact.
- Put the note title and source URL in the document title or context fields, so the UI can show them without the model having to copy the URL.
- Fail closed: if an answer sentence comes back with no citation, show it as unsupported or drop it rather than presenting it as sourced.
- An in-browser model has no Citations API, so the same contract (numbered passages, cite by number, check in code) has to be built into the prompt and the page.
