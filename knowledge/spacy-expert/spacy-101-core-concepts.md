# spaCy 101: tokenizer, annotations, vocab and similarity

- Source: spaCy 101: Everything you need to know · spaCy Usage Documentation — https://spacy.io/usage/spacy-101 (accessed 2026-11-30)
- Publisher: Explosion
- Licence: MIT · Copy in repo: link only

Why this matters for spacy-expert: beginner questions ("what does a parse look like?", "why is Apple an ORG?", "how does tokenisation work?") are answered by spaCy's own introductory page, including its worked Apple example.

## Key facts
- spaCy 101 worked example: in "Apple is looking at buying U.K. startup for $1 billion", en_core_web_sm labels Apple as ORG (characters 0 to 5), U.K. as GPE (27 to 31) and $1 billion as MONEY (44 to 54).
- spaCy 101 parse of the same sentence: Apple is PROPN/NNP with dep nsubj, "is" is AUX with dep aux, "looking" is the ROOT verb, "buying" is pcomp, "startup" is dobj and "billion" is pobj.
- spaCy 101 says named entity recognition asks a statistical model for a prediction, so results depend strongly on its training examples and may need tuning for a given use case.
- The spaCy tokenizer first splits text on whitespace, then works left to right checking each substring for a tokenizer exception rule (for example "don't" becomes "do" and "n't", while "U.K." stays one token) and for a splittable prefix, suffix or infix.
- The spaCy tokenizer is special: it is not part of the regular pipeline, does not appear in nlp.pipe_names, and turns a string into a Doc while all other components take and return a Doc.
- A spaCy Doc keeps all information of the original text, including whitespace, so the original string can always be rebuilt from tokens and their trailing whitespace.
- spaCy encodes all strings as hash values in the StringStore (for example "coffee" hashes to 3197928453018144401); hashes cannot be reversed, so objects must share the same Vocab to look strings up.
- spaCy 101 says statistical components such as the tagger, parser and ner are typically independent and share no features, so one can be removed without affecting the others, unless they share a Tok2Vec or Transformer layer.
- spaCy 101 says the parser respects sentence boundaries set by an earlier component, and an EntityRuler placed before the ner makes the entity recognizer take the existing entities into account.
- spaCy similarity for Doc and Span defaults to the average of token vectors, so it ignores word order and "fast food" is the average of "fast" and "food".
- spaCy 101 says en_core_web_lg includes 685k unique vectors, and an out-of-vocabulary word in en_core_web_md gets a 300-dimension vector of zeros.
- spaCy 101 says spaCy is not a platform or API service, not an out-of-the-box chatbot engine and not research software; it avoids offering several equivalent algorithms, unlike NLTK or CoreNLP.
- spaCy container objects are Doc, DocBin, Example, Language, Lexeme (a context-free vocabulary entry with no POS or parse), Span, SpanGroup and Token; Span and Token are views into the Doc.
- spaCy has three matchers: DependencyMatcher (patterns over dependency trees using Semgrex operators), Matcher (token rules similar to regular expressions) and PhraseMatcher (phrases).

## How to apply it here
- Reuse the Apple sentence as the reference example when explaining entities or parses; its expected labels are documented by the publisher.
- When a visitor asks why one sentence labels a word differently, explain that the ner predicts from context and point to the EntityRuler for fixed names.
- Do not offer similarity answers with en_core_web_sm in mind; the docs use the md or lg packages because they ship word vectors.
