# spaCy Token attributes: text, tags, entities and the parse tree

- Source: Token · spaCy API Documentation — https://spacy.io/api/token (accessed 2026-11-30)
- Publisher: Explosion
- Licence: MIT · Copy in repo: link only

Why this matters for spacy-expert: every parse table, entity legend and pattern in this lab reads Token attributes; exact names, codes and string-versus-integer forms prevent wrong answers about what spaCy returns.

## Key facts
- Every spaCy Token attribute with a trailing underscore (pos_, tag_, dep_, lemma_, ent_type_) returns a string, while the same name without the underscore (pos, tag, dep, lemma, ent_type) returns an integer hash or ID.
- spaCy Token.pos_ is the coarse-grained part of speech from the Universal POS tag set, while Token.tag_ is the fine-grained, treebank-specific part of speech.
- spaCy Token.ent_iob_ is "B" when the token begins an entity, "I" inside an entity, "O" outside an entity and "" when no entity tag is set; the integer Token.ent_iob uses 3, 1, 2 and 0 for the same states.
- spaCy Token.shape_ replaces letters with x or X and digits with d, and truncates runs of the same character after 4, giving forms such as "Xxxx" or "dd".
- spaCy Token.prefix_ defaults to the first 1 character of the token and Token.suffix_ defaults to the last 3 characters.
- spaCy Token.like_num is True for tokens that represent a number, including "10.9", "10" and "ten"; like_url and like_email flag URL-like and email-like tokens.
- spaCy Token.is_oov is True when the token has no word vector, and Token.has_vector, Token.vector and Token.vector_norm need a pipeline that ships vectors.
- spaCy Token.similarity computes a semantic similarity estimate that defaults to cosine similarity over vectors, and it needs a model.
- spaCy Token.idx is the token's character offset in the parent Doc, Token.i is its token index, and Token.text_with_ws adds the trailing space if one exists.
- spaCy Token.is_sent_start defaults to True for the first token in a Doc and can be None when sentence boundaries are unknown.
- spaCy Token.head is the syntactic parent ("governor"); Token.children yields tokens whose head is this token, and Token.lefts and Token.rights split those children by side, with n_lefts and n_rights as counts.
- spaCy Token.subtree yields the token and all its descendants, Token.ancestors yields parents and grandparents, and Token.left_edge and Token.right_edge give the outermost tokens of the subtree.
- spaCy Token.conjuncts returns a tuple of coordinated tokens, not including the token itself.
- spaCy Token.set_extension(name, default=..., getter=..., setter=..., method=...) registers a custom attribute read as token._.name; get_extension raises KeyError for an unknown name.

## How to apply it here
- Write the string forms (pos_, dep_, ent_type_) into JSON for the page, never the integer hashes, which differ between vocabularies.
- Serialise the head as head.i (an index), because Token.head is a Token object.
- Use Token.subtree with left_edge and right_edge to cut a whole phrase out of a parse, for example the full object of a verb.
- Explain an empty ent_iob_ as "no entity annotation was set", which is different from "O" (annotated as outside).
