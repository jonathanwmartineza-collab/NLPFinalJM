# spaCy SpanRuler: rule-based spans and entities

- Source: SpanRuler · spaCy API Documentation — https://spacy.io/api/spanruler (accessed 2026-11-30)
- Publisher: Explosion
- Licence: MIT · Copy in repo: link only

Why this matters for spacy-expert: the SpanRuler is the rule component that can keep overlapping matches in Doc.spans (which Doc.ents cannot), and it can also write entities, so it is the modern alternative to the EntityRuler when terms nest or overlap.

## Key facts
- The spaCy SpanRuler adds matches to Doc.spans and/or Doc.ents using token-based rules or exact phrase matches, combining an internal Matcher and an internal PhraseMatcher.
- The spaCy SpanRuler saves matches as a SpanGroup under Doc.spans[spans_key]; the spans_key setting defaults to "ruler", and setting spans_key to None saves no spans.
- The spaCy SpanRuler annotate_ents setting defaults to False; when it is True the matches are also written to Doc.ents, which sets Token.ent_type_ and Token.ent_iob_.
- The spaCy SpanRuler ents_filter setting decides how matches become non-overlapping entities, and it defaults to util.filter_chain_spans.
- The spaCy SpanRuler source defines prioritize_new_ents_filter, which lets new spans replace overlapping entities to mimic the EntityRuler's overwrite_ents=True, and prioritize_existing_ents_filter, which keeps existing entities to mimic overwrite_ents=False.
- Those spaCy SpanRuler filters sort candidate spans by length, longest first, and for equal length prefer the span that starts earlier.
- The spaCy SpanRuler overwrite setting is documented with a default of True: existing spans under the same key, or existing Doc.ents when annotate_ents is on, are removed before the new matches are added.
- The spaCy SpanRuler phrase_matcher_attr setting is passed to the internal PhraseMatcher as attr (for example "LOWER"), and validate is passed to both internal matchers; validate defaults to False.
- The spaCy SpanRuler default scorer is Scorer.score_spans on Doc.spans[spans_key] with overlapping spans allowed.
- A spaCy SpanRuler pattern is a dictionary with "label" and "pattern" keys and an optional "id"; the pattern is a string for a phrase pattern or a list of token dictionaries for a token pattern.
- SpanRuler.remove(label) and SpanRuler.remove_by_id(pattern_id) raise ValueError when the label or ID is not present; SpanRuler.clear() removes all patterns.
- SpanRuler.to_disk saves patterns as newline-delimited JSON (JSONL), and SpanRuler.initialize removes any existing patterns before loading the patterns it is given.
- The spaCy SpanRuler warns (warning W036) when it is called with no patterns, and len(span_ruler) returns the number of patterns.

## How to apply it here
- Choose the SpanRuler with a spans_key when one phrase legitimately belongs to two categories (for example a product that is also a standard), because Doc.spans allows overlaps.
- Choose annotate_ents=True only when the result must feed doc.ents and a single label per token is acceptable.
- Keep patterns in a JSONL file under version control so the SpanRuler or EntityRuler can be reloaded and reviewed line by line.
- Remember that SpanRuler.initialize clears patterns, so load the pattern file in initialize rather than adding patterns before it.
