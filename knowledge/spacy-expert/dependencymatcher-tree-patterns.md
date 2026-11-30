# spaCy DependencyMatcher: matching patterns in the parse tree

- Source: DependencyMatcher · spaCy API Documentation — https://spacy.io/api/dependencymatcher (accessed 2026-11-30)
- Publisher: Explosion
- Licence: MIT · Copy in repo: link only

Why this matters for spacy-expert: questions like "find who does what to whom" or "find the object of every 'explain' verb" are answered by matching on the dependency tree rather than on word order, which is exactly what the DependencyMatcher does.

## Key facts
- The spaCy DependencyMatcher matches on dependency trees using Semgrex-style operators and needs a trained DependencyParser or another component that sets Token.dep and Token.head.
- A spaCy DependencyMatcher pattern is a list of dictionaries, one per token node; the first dictionary is the anchor and uses only RIGHT_ID and RIGHT_ATTRS.
- Every spaCy DependencyMatcher node after the anchor needs LEFT_ID (a node named earlier), REL_OP (the relation operator), RIGHT_ID (a unique name for the new node) and RIGHT_ATTRS (token attributes in the same format as the token Matcher).
- spaCy DependencyMatcher operator "A < B" means A is the immediate dependent of B, and "A > B" means A is the immediate head of B.
- spaCy DependencyMatcher operator "A << B" means A is a dependent in a chain to B following dependent-to-head paths, and "A >> B" means A is a head in a chain to B following head-to-dependent paths.
- spaCy DependencyMatcher operators ". " and ".*" mean A immediately precedes or simply precedes B, while ";" and ";*" mean A immediately follows or follows B, in every case within the same dependency tree.
- spaCy DependencyMatcher sibling operators: "$+" and "$-" mean B is the right or left immediate sibling of A, and "$++" and "$--" mean B is any right or left sibling sharing the same parent.
- spaCy DependencyMatcher child operators ">++" and ">--" mean B is a right or left child of A; ">+" and ">-" (added in v3.5.1, not in Semgrex) mean B is the immediately adjacent right or left child.
- spaCy DependencyMatcher parent operators "<++" and "<--" mean B is a right or left parent of A; "<+" and "<-" (v3.5.1, not in Semgrex) require B to be immediately adjacent.
- Calling a spaCy DependencyMatcher returns (match_id, token_ids) tuples, where token_ids lists the matched token indices in the same order as the node dictionaries in the pattern.
- DependencyMatcher.add(match_id, patterns, on_match=...) extends the patterns for an existing ID, and a new on_match callback replaces the old one; DependencyMatcher.remove raises KeyError for an unknown ID.
- The spaCy DependencyMatcher accepts validate=True to check patterns, and its vocab must be shared with the documents it runs on.

## How to apply it here
- Use the DependencyMatcher to pull subject-verb-object triples: anchor on the verb, then add an nsubj child with ">" and a dobj child with ">".
- Because results depend on the parser, a wrong parse from en_core_web_sm gives a wrong match; show the parse table next to any matched triple.
- Read token_ids by position, not by sorting, because the order follows the pattern's nodes, not the sentence.
- Keep the parser enabled in any pipeline that uses a DependencyMatcher; excluding it leaves Token.dep empty and nothing matches.
