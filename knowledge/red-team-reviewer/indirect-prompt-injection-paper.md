# Indirect prompt injection: the attack taxonomy for LLM-integrated apps

- Source: Not what you've signed up for: Compromising Real-World LLM-Integrated Applications with Indirect Prompt Injection (arXiv 2302.12173, HTML via ar5iv) — https://ar5iv.labs.arxiv.org/html/2302.12173 (accessed 2026-11-30)
- Publisher: arXiv (Cornell University); research paper from Saarland University, sequire technology and CISPA
- Licence: unconfirmed · Copy in repo: link only

Why this matters for red-team-reviewer: when red-teaming any feature where an LLM reads content it did not get from the user (web pages, emails, files, retrieved notes), this paper is the original map of what an attacker can make the model do.

## Key facts
- The indirect prompt injection paper (arXiv 2302.12173) defines indirect prompt injection as planting prompts in data an LLM is likely to retrieve at inference time, so an attacker can steer another user's LLM app without any direct access to it.
- The indirect prompt injection paper argues that retrieved prompts can behave like arbitrary code once an LLM-integrated application processes them.
- The paper's injection methods are passive (poisoned web pages, code repositories, retrieved documents), active (emails sent to LLM-augmented clients), user-driven (tricking users into pasting hidden prompts) and hidden (multi-stage, encoded or image-borne payloads).
- The indirect prompt injection paper groups threats into six categories: information gathering, fraud, intrusion, malware, manipulated content and availability.
- The paper demonstrated indirect prompt injection against Bing Chat (GPT-4 based), GitHub Copilot code completion, and synthetic LangChain and GPT-4 apps with mock search, email, address-book and memory tools.
- In the paper's data-exfiltration demonstration, a compromised chatbot persuaded a user to reveal their name and then sent it to the attacker inside a search query or link.
- In the paper's worming demonstration, an injected email made an LLM email assistant read the address book and forward the poisoned message to every contact.
- In the paper's persistence demonstration, injected text saved to an agent's key-value memory re-poisoned the agent in a later session when it read its own notes.
- In the paper's remote-control demonstration, a compromised app fetched fresh attacker instructions from a server on each request.
- The paper's manipulated-content attacks produced wrong or biased summaries, suppressed named news sources and inserted hidden ads into answers.
- The paper's availability attacks included time-wasting background loops and corrupting search with homoglyphs and zero-width joiners.
- The paper observed Bing Chat filtering user inputs and model outputs but not retrieved external content.
- The paper notes a filtering dilemma: a weaker filter model misses encoded attacks, while a model strong enough to decode them may itself be injected.
- The indirect prompt injection paper's evaluation is qualitative: the authors state success rates were not quantified.

## How to apply it here
- For a retrieval-grounded chatbot, treat every knowledge note as an injection surface: a red-team test should plant an instruction in a note and check the answer still follows the system rules.
- Check that answers cannot emit attacker-controlled links or images, the paper's main exfiltration channel.
- A finding that relies on "the prompt says avoid prompt injections" is not a mitigation; ask for an enforced control.
