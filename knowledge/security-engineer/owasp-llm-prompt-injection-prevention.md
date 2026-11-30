# OWASP LLM Prompt Injection Prevention: attacks and layered defences

- Source: LLM Prompt Injection Prevention - OWASP Cheat Sheet Series — https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html (accessed 2026-11-30)
- Publisher: OWASP Foundation (OWASP Cheat Sheet Series)
- Licence: CC BY-SA 4.0 · Copy in repo: link only

Why this matters for security-engineer: visitors ask how to stop people tricking a chatbot into ignoring its rules. This cheat sheet names the attack families and says which defences are real controls and which are only screening.

## Key facts
- The OWASP LLM Prompt Injection Prevention Cheat Sheet says prompt injection works because an LLM processes instructions and data together without clear separation; concatenating system instructions with raw user input is its example of a vulnerable pattern.
- Indirect (remote) prompt injection hides instructions in content the model reads, such as web pages, emails, attachments, code comments, issues, reviews and hidden text, rather than in the user's own message.
- Obfuscated prompt injection uses Base64, hex, invisible Unicode characters, LaTeX white text, typoglycemia (scrambled inner letters) and low-resource languages to slip past keyword filters.
- Best-of-N jailbreaking tries many prompt variants (capitalisation, spacing, shuffling) until one works; the cheat sheet cites up to 10,000 variants reaching 89% success on GPT-4o and 78% on Claude 3.5 Sonnet, and notes temperature zero did not stop it.
- OWASP states that input screening for prompt injection is not a security boundary: keyword filters over-match words like "delete" or "system" and miss paraphrases, other languages and encodings.
- Unicode tag characters in the range U+E0000 to U+E007F can hide instructions; OWASP advises routing unexpected zero-width or tag characters to review, and notes NFKC normalisation does not remove zero-width characters.
- Structured prompts that label instructions and data help formatting but are not enforcement; OWASP points to StruQ, which pairs reserved delimiter tokens and front-end filtering with a specially trained model.
- Output monitoring for LLMs checks responses for system-prompt leakage, API-key patterns and numbered instruction lists; the cheat sheet's example blocks responses over 5,000 characters.
- Human-in-the-loop approval for consequential LLM actions should be tied to the exact operation, target and arguments, and execution must check approval for that exact action.
- OWASP recommends least privilege for LLM tools: minimal permissions, read-only database accounts and narrow API scopes, with tool arguments validated in code outside the model.
- Guardrail models named by OWASP include Llama Guard, ShieldGemma, IBM Granite Guardian and Prompt Guard; OWASP warns guardrail LLMs can themselves be injected and add latency and cost.
- The cheat sheet's smoke test has 16 attack inputs and 9 benign requests; OWASP says a passing smoke test does not show resistance to a persistent adversary.
- Prompt-injection false-positive rate, per OWASP, equals incorrect security refusals divided by applicable benign requests; a system that refuses everything scores 100%.

## How to apply it here
- Treat every model answer as untrusted output: render it as text or sanitised Markdown, never as raw HTML.
- For an in-browser chatbot with no tools and no secrets, the realistic harm is misleading text, so put effort into grounding answers in retrieved notes and refusing outside them, not into keyword blocklists.
- When testing, use dummy markers instead of real secrets and report attack and benign results separately.
