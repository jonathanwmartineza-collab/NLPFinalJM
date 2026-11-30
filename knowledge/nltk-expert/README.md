# Knowledge index: nltk-expert

Read this index first, then the notes that fit the task. Name the notes you used in your answer.

## Quick reference
- Pin nltk 3.9.4: it is also the version inside Pyodide 314.0.8, so build and live box match.
- NLTK 3.9+ needs the `punkt_tab` data package (not the old pickled `punkt`) for word_tokenize and sent_tokenize.
- Data packages: punkt_tab, stopwords, vader_lexicon; download with `raise_on_error=True`, put the folder first on `nltk.data.path`.
- VADER: use `compound`; Positive >= 0.05, Negative <= -0.05, else Neutral; cite the VADER paper (ICWSM 2014). nlp/nltk_core.py rounds the four scores to 3 places.
- Top words (nlp/nltk_core.py `content_words` + `top_words`): lowercase, drop English stopwords plus the module's `EXTRA_STOP`, one-letter tokens and tokens with no letter; FreqDist counts sorted by `(-count, word)` so ties are stable.
- Collocations: the app ranks bigrams by likelihood ratio only (`collocations()`), after `apply_freq_filter` (4 for the build corpus; 2 for live text over 60 content words, else 1). If PMI is ever shown, filter at 2 or 3 first.

## Notes
- [NLTK tokenization, stopwords and data packages](tokenization-and-data.md): word/sent tokenize, punkt_tab, stopwords, nltk.download and nltk.data.path, the trimmed data zip. Read before touching data or tokenizing.
- [VADER sentiment in NLTK](vader-sentiment.md): API, the four scores, thresholds, rules, reference sentences, limits. Read for the sentiment panel and live box.
- [FreqDist and bigram collocations in NLTK](freqdist-and-collocations.md): counting, filters, PMI vs likelihood ratio, JSON shape. Read for top words and word pairs.
- [Stemming vs lemmatization, and how the live topic matching uses them](stemming-and-topic-matching.md): `PorterStemmer` stems vs spaCy lemmas, how the live coach matches topics, the over-stemming guard, routing evaluation. Read for search, matching and routing questions.
- [NLTK association measures for collocations (nltk.metrics.association)](association-measures-api.md): Which score ranks collocations: PMI, likelihood ratio, chi-square, t, Dice.
- [Chunking, IOB tags and named entities in NLTK (NLTK book chapter 7)](chunking-and-named-entities-in-nltk.md): Noun-phrase chunking, IOB tags, ne_chunk entity types, chunker scores.
- [NLTK corpora, corpus readers, ConditionalFreqDist and the stopwords list (NLTK book chapter 2)](corpora-and-conditional-freqdist.md): Which corpora NLTK has, corpus reader API, ConditionalFreqDist, stopword share.
- [N-gram language models in NLTK (nltk.lm): padding, vocabulary, scores, perplexity](ngram-language-models-nltk-lm.md): N-gram language models in NLTK, <UNK>, smoothing classes and perplexity.
- [Tokens, types, lexical diversity and frequency in the NLTK book (chapter 1)](nltk-book-ch01-tokens-types.md): Tokens vs types, lexical diversity, FreqDist and collocation basics with book numbers.
- [Part-of-speech tagging in NLTK: tagsets, n-gram taggers, backoff and accuracy (NLTK book chapter 5)](pos-tagging-and-taggers.md): POS tags, universal tagset, n-gram taggers, backoff and tagger accuracy.
- [Processing raw text in NLTK: Unicode, regex tokenizing, stemmers, lemmatiser, segmentation (NLTK book chapter 3)](raw-text-regex-and-normalisation.md): Cleaning raw text: Unicode, regex tokenizing, Porter vs Lancaster, lemmatiser.
- [Text classification in NLTK: features, Naive Bayes, decision trees and evaluation (NLTK book chapter 6)](text-classification-in-nltk.md): Building and evaluating an NLTK classifier (Naive Bayes, decision tree, P/R/F).
- [NLTK TweetTokenizer for casual and social-media text (nltk.tokenize.casual)](tweet-tokenizer-casual.md): Tokenizing chatty text with emoticons, hashtags, handles or stretched words.
- [WordNet in NLTK: synsets, relations, similarity and morphy](wordnet-in-nltk.md): Synonyms, word senses, WordNet relations, similarity scores or morphy.
- [NLP final architecture](../_shared/nlp-final-architecture.md): where each part runs, file map, owners.
- [This website: how to use the experts and where their answers come from](../_shared/this-site-how-answers-work.md): grounded answers, sources, getting started, troubleshooting.
- [This website: privacy note](../_shared/this-site-privacy.md): what stays on the device, what the site stores, the model download.
- [This website: the NLP Lab](../_shared/this-site-nlp-lab.md): what NLTK and spaCy do here and where each runs.
- [This website: the on-device AI models](../_shared/this-site-models.md): Quality and Lite tiers, sizes, licences.

Maintained by the knowledge-curator (source-notes skill). Last reviewed 2026-11-30.
