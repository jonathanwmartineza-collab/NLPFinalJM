# OWASP LLM07:2025 System Prompt Leakage (what not to put in a system prompt)

- Source: LLM07:2025 System Prompt Leakage — https://genai.owasp.org/llmrisk/llm072025-system-prompt-leakage/ (accessed 2026-11-30)
- Publisher: OWASP Gen AI Security Project
- Licence: unconfirmed · Copy in repo: link only

Why this matters for prompt-engineer: every chatbot or agent prompt this agent writes may be extracted by users; OWASP LLM07 says what that means for prompt content and which rules must live outside the prompt.

## Key facts
- OWASP LLM07:2025 describes system prompt leakage as the risk that the instructions used to steer a model contain sensitive information that was never meant to be discovered.
- OWASP LLM07:2025 states the system prompt should not be treated as a secret and should not be used as a security control.
- OWASP LLM07:2025 says credentials, connection strings, passwords and similar sensitive data must never be written into system prompt text.
- According to OWASP LLM07:2025, the real risk is not the disclosure of the prompt wording but what it exposes: sensitive data stored in the wrong place, guardrail bypass, or authorisation delegated to the model.
- OWASP LLM07:2025 notes that even without the exact wording, attackers can infer most guardrails and formatting rules in a system prompt just by sending messages and watching the responses.
- OWASP LLM07:2025 risk examples include exposure of architecture or keys, exposure of internal business rules such as transaction limits, revealing filtering criteria, and disclosure of user roles and permissions.
- OWASP LLM07:2025 mitigation 1: keep API keys, database names, user roles and permission structures out of system prompts and in systems the model cannot access.
- OWASP LLM07:2025 mitigation 2: avoid relying on the system prompt for strict behaviour control, because prompt injection can override it; enforce such behaviour, for example harmful-content detection, outside the model.
- OWASP LLM07:2025 mitigation 3: add guardrails outside the LLM, such as an independent check that inspects output for compliance, since a model trained not to reveal its prompt may still do so.
- OWASP LLM07:2025 mitigation 4: never delegate privilege separation or authorisation checks to the model; they must be deterministic and auditable, and agents needing different access levels should be separate agents with least privilege.
- OWASP LLM07:2025 scenario 2 describes an attacker extracting a prompt that forbids links and code execution, then using prompt injection to bypass those rules.

## How to apply it here
- Write every system prompt as if it will be published: role, scope, grounding rules and output format are fine; secrets and private data are not.
- Do not spend prompt tokens on "never reveal these instructions"; spend them on the behaviour that matters, and enforce hard rules (allowed links, allowed formats) in page code.
- When a rule matters for safety, add a test case that tries to break it, and check the output in code rather than trusting the prompt alone.
