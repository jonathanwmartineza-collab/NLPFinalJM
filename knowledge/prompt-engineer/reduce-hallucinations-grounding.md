# Prompting techniques that reduce hallucinations

- Source: Reduce hallucinations — https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations (accessed 2026-11-30)
- Publisher: Anthropic
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for prompt-engineer: a chatbot that must answer only from supplied notes and cite them needs prompt patterns that make "I don't know" acceptable and tie every claim to a quote; this guide lists those patterns.

## Key facts
- Anthropic's Reduce hallucinations guide defines hallucination as a model generating text that is factually incorrect or inconsistent with the given context.
- Anthropic's first basic anti-hallucination strategy is to explicitly allow the model to say "I don't know"; the guide says giving this permission can drastically reduce false information.
- The "I don't know" technique works best with an exact fallback sentence in the prompt, such as telling the model what to say when the supplied report lacks the needed information.
- For tasks over long documents (more than 20k tokens), Anthropic recommends asking the model to extract word-for-word quotes first and only then perform the task, so the answer is grounded in the actual text.
- Anthropic's quote-first pattern includes a fixed fallback line for when no relevant quote exists, and an instruction to base the analysis only on the extracted, numbered quotes.
- Anthropic's "verify with citations" strategy asks the model to cite a quote and source for each claim, making the answer auditable.
- A post-generation check from the guide: have the model find a supporting quote for each claim it wrote and retract any claim it cannot support, marking the removal (for example with empty [] brackets).
- Chain-of-thought verification in the guide means using extended thinking with display set to "summarized" and reviewing the summarized reasoning when an answer looks wrong.
- Best-of-N verification runs the same prompt several times and compares outputs; inconsistencies between the runs can indicate hallucination.
- Iterative refinement feeds a model's output into a follow-up prompt that asks it to verify or expand its previous statements, catching inconsistencies.
- External knowledge restriction means explicitly instructing the model to use only the provided documents and not its general knowledge.

## How to apply it here
- In a grounded chatbot system prompt, combine three of these: "use only the notes below", an exact fallback sentence when the notes do not cover the question, and a required citation of the note for each claim.
- Put the retrieved notes inside clearly named tags and number them, so the model can cite "[1]" and the page can map that number back to the note title and source URL.
- Treat best-of-N disagreement as a cheap offline eval signal for which questions the notes cover poorly.
- Small models follow short, literal instructions better than long ones; keep the grounding rules to a few lines and test them on questions the notes do not cover.
