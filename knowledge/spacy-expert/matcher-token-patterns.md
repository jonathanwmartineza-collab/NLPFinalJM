# spaCy Matcher: token patterns, operators and match results

- Source: Matcher · spaCy API Documentation — https://spacy.io/api/matcher (accessed 2026-11-30)
- Publisher: Explosion
- Licence: MIT · Copy in repo: link only

Why this matters for spacy-expert: the Matcher is the tool for finding phrases by their token attributes (shape, POS, lemma, entity type) when a fixed word list is not enough, for example version numbers or "verb + product name" patterns.

## Key facts
- A spaCy Matcher pattern is a list of dictionaries, and each dictionary describes exactly one token and the attributes that token must have.
- spaCy Matcher text keys are ORTH and TEXT (exact verbatim text), NORM (normalised text), LOWER (lowercase text) and LENGTH (length of the token text as an integer).
- spaCy Matcher boolean flag keys include IS_ALPHA, IS_ASCII, IS_DIGIT, IS_LOWER, IS_UPPER, IS_TITLE, IS_PUNCT, IS_SPACE, IS_STOP, IS_SENT_START, LIKE_NUM, LIKE_URL, LIKE_EMAIL and SPACY (token has a trailing space).
- spaCy Matcher linguistic keys are POS, TAG, MORPH, DEP, LEMMA and SHAPE, plus ENT_TYPE, ENT_IOB, ENT_ID and ENT_KB_ID for entity information; the key "_" reaches custom extension attributes.
- spaCy Matcher OP quantifiers: "!" requires 0 matches (negation), "?" allows 0 or 1, "+" requires 1 or more, "*" allows 0 or more, and {n}, {n,m}, {n,} and {,m} set exact or bounded repetition counts.
- A spaCy Matcher token value can be a dictionary of properties instead of a single value: REGEX, IN, NOT_IN, IS_SUBSET, IS_SUPERSET, INTERSECTS and the numeric comparisons ==, >=, <=, > and <.
- The spaCy Matcher FUZZY property, by default, allows a Levenshtein edit distance of at least 2 and up to 30% of the pattern string length; FUZZY1 to FUZZY9 cap the edit distance at exactly N.
- Since spaCy v3.5, the Matcher REGEX and FUZZY properties can be combined with IN and NOT_IN.
- Creating a spaCy Matcher with validate=True checks every added pattern against a JSON schema and raises MatchPatternError for wrong types or unexpected property names.
- Calling a spaCy Matcher on a Doc or Span returns a list of (match_id, start, end) tuples, where start and end are token indices describing doc[start:end].
- The spaCy Matcher call option as_spans=True returns Span objects labelled with the match ID instead of tuples; with_alignments=True (v3.0.6+) adds the pattern index of each matched token.
- When one spaCy Matcher label holds several patterns, the returned matches do not say which pattern produced a match, so give patterns separate IDs if you need to know.
- Matcher.add(match_id, patterns, on_match=..., greedy=...) extends existing patterns for an ID; greedy can be "FIRST" or "LONGEST" to filter overlapping matches, and an on_match callback receives matcher, doc, i and matches.
- len(matcher) counts rules (one per ID), not individual patterns; Matcher.remove raises KeyError for an unknown ID and Matcher.get returns an (on_match, patterns) tuple.

## How to apply it here
- Use the Matcher for shape-based terms (for example a SHAPE or LIKE_NUM token after a product name) and keep plain word lists in the EntityRuler or PhraseMatcher.
- Turn on validate=True in the build so a typo in a pattern key fails loudly instead of silently matching nothing.
- Use greedy="LONGEST" when "+" or "*" operators would otherwise return many overlapping partial matches.
- Patterns that use POS, DEP or LEMMA need the tagger, parser or lemmatizer to have run; keep those components enabled.
