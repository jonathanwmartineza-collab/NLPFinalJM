# spaCy PhraseMatcher for large terminology lists

- Source: PhraseMatcher · spaCy API Documentation — https://spacy.io/api/phrasematcher (accessed 2026-11-30)
- Publisher: Explosion
- Licence: MIT · Copy in repo: link only

Why this matters for spacy-expert: a list of product names, standards or glossary terms is best matched with the PhraseMatcher, which takes Doc objects as patterns and is built for long term lists, rather than hand-writing one token pattern per term.

## Key facts
- The spaCy PhraseMatcher is designed to match large terminology lists efficiently, and its patterns are Doc objects rather than lists of token dictionaries.
- The spaCy PhraseMatcher compares the ORTH attribute (verbatim token text) by default, so "spaCy" and "spacy" are different unless another attribute is chosen.
- Creating the spaCy PhraseMatcher with attr="LOWER" gives case-insensitive matching, because only the lowercase token texts are compared.
- The spaCy PhraseMatcher attr setting can in principle compare other attributes, such as sequences of the same part-of-speech tags or dependency labels.
- The spaCy PhraseMatcher vocab argument must be the same Vocab object shared with the documents the matcher will run on.
- With validate=True, the spaCy PhraseMatcher warns (UserWarning) when a pattern Doc carries annotations that the match does not need, such as POS tags when matching on text, because creating such patterns is much slower.
- PhraseMatcher.add(key, docs, on_match=...) adds a rule; adding to an existing key extends its patterns, while a new on_match callback replaces the old one.
- Calling the spaCy PhraseMatcher on a Doc or Span returns (match_id, start, end) tuples describing doc[start:end]; as_spans=True (v3.0+) returns labelled Span objects instead.
- len(phrase_matcher) returns the number of rules (match IDs), not the number of individual phrase patterns.
- PhraseMatcher.remove(key) deletes a rule by match ID and raises KeyError if that key does not exist; "key in phrase_matcher" checks whether a rule exists.

## How to apply it here
- Build pattern Docs with nlp.make_doc(term) (tokenizer only) so the patterns carry no unnecessary annotations and the validate warning stays quiet.
- Use attr="LOWER" for product and tool names that visitors type in mixed case, matching the EntityRuler's phrase_matcher_attr choice.
- Give each term family its own key, because the match tuple only reports the key, not which phrase inside the key matched.
- Choose the PhraseMatcher when the rule is "this exact phrase"; choose the token Matcher when the rule depends on shape, POS or quantifiers.
