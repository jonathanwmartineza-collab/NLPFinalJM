# Chunking, IOB tags and named entities in NLTK (NLTK book chapter 7)

- Source: 7. Extracting Information from Text — https://www.nltk.org/book/ch07.html (accessed 2026-11-30)
- Publisher: NLTK Project (Natural Language Processing with Python, free online edition)
- Licence: Creative Commons Attribution-Noncommercial-No Derivative Works 3.0 United States (as stated in the online book) · Copy in repo: link only

Why this matters for nltk-expert: visitors ask how NLTK finds noun phrases and names, and how that compares with spaCy's entities; chapter 7 gives the grammar syntax, entity types and measured chunker scores.

## Key facts
- NLTK book chapter 7 describes an information extraction pipeline: sentence segmentation, word tokenisation, POS tagging, entity detection, then relation detection producing (entity, relation, entity) tuples.
- NLTK RegexpParser chunk grammars match tag patterns; NP: {<DT>?<JJ>*<NN>} chunks an optional determiner, any adjectives and a noun, giving "the little yellow dog" and "the cat".
- NLTK chunks are non-overlapping spans, stored as trees and convertible to IOB tags: B marks the first token of a chunk, I a token inside it, and O a token outside any chunk, with the type appended as in B-NP.
- The NLTK CoNLL-2000 chunking corpus holds about 270k words of Wall Street Journal text with train and test sections and NP, VP and PP chunk types; chunk_types=['NP'] keeps only noun phrases.
- NLTK book chapter 7 baseline: an empty RegexpParser scores 43.4% IOB accuracy but 0% precision, recall and F-measure on CoNLL-2000 NPs, showing why IOB accuracy alone misleads.
- NLTK book chapter 7 simple regex NP chunker {<[CDJNP].*>+} scores 87.7% IOB accuracy with precision 70.6%, recall 67.8% and F-measure 69.2%.
- NLTK unigram and bigram chunkers trained on CoNLL-2000 reach F-measure 83.2% and 84.5%; a classifier chunker with lookahead, paired and tags-since-determiner features reaches 89.8%.
- NLTK book chapter 7 entity types: ORGANIZATION, PERSON, LOCATION, DATE, TIME, MONEY, PERCENT, FACILITY and GPE (geo-political entity, such as South East Asia).
- NLTK nltk.ne_chunk labels entities with those types, for example "U.S." as GPE; with binary=True it marks every entity simply as NE.
- NLTK nltk.sem.extract_rels finds relations between entity pairs, such as ORG in LOC, using a regex over the words between them; the book warns that plain string patterns give false positives.
- NLTK book chapter 7 notes chunkers can be rule-based (RegexpParser) or learned (a consecutive classifier chunker), and cascaded chunkers can build nested structures.

## How to apply it here
- Report chunker or NER quality with precision, recall and F-measure over chunks, never IOB tag accuracy alone.
- NLTK's ne_chunk label set (GPE, ORGANIZATION, FACILITY) differs from spaCy's labels, so map labels explicitly before comparing the two libraries.
- The NLP Lab module is pinned to punkt_tab, stopwords and vader_lexicon, so check that tagging and chunking data are installed before offering ne_chunk results.
