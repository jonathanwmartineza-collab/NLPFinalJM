# Grounded answers: techniques that reduce hallucinations

- Source: Reduce hallucinations - Claude Platform Docs — https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations (accessed 2026-11-30)
- Publisher: Anthropic
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for knowledge-curator: the site's rule is "answer only from the notes and cite them"; this vendor guide lists the techniques behind that rule (permission to say "I don't know", quoting first, citing each claim, retracting unsupported claims), which tells a curator what the notes must make possible.

## Key facts
- The Claude docs define hallucination as a language model generating text that is factually incorrect or inconsistent with the given context, which undermines the reliability of AI solutions.
- The Claude docs' first basic technique is to explicitly allow the model to say "I don't know"; the docs say giving permission to admit uncertainty can drastically reduce false information.
- The Claude docs' example of allowing uncertainty instructs the model to reply that it lacks enough information to assess something when the supplied report does not cover it.
- The Claude docs recommend, for long documents over 20k tokens, asking the model to extract word-for-word quotes first and then do the task, which grounds the answer in the actual text.
- The Claude docs' quote-first example tells the model to state "No relevant quotes found" when nothing relevant exists and to base its analysis only on the extracted quotes, referenced by number.
- The Claude docs recommend making answers auditable by having the model cite quotes and sources for each claim.
- The Claude docs describe post-hoc verification: after drafting, the model finds a supporting quote for each claim, and any claim without a supporting quote is retracted and its place marked with empty brackets.
- The Claude docs list external knowledge restriction as an advanced technique: explicitly instruct the model to use only the provided documents and not its general knowledge.
- The Claude docs list best-of-N verification as an advanced technique: run the same prompt several times and treat inconsistent outputs as a sign of hallucination.
- The Claude docs list iterative refinement (feeding outputs back for verification) and reviewing summarised reasoning in thinking blocks as further checks.

## How to apply it here
- Write notes so every bullet is quotable on its own; a model can only cite and verify claims that exist as clear, self-contained statements.
- Keep a fallback answer ("the notes don't cover this") and never pad notes with guesses to avoid it; an honest gap is better than a confident error.
- Put the source title and URL on every note so each quoted bullet can be traced back for the citation.
- These are techniques from a vendor's model documentation; their effect on small open models should be checked with the site's own test questions.
