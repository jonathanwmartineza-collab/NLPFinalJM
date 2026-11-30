# NLTK corpora, corpus readers, ConditionalFreqDist and the stopwords list (NLTK book chapter 2)

- Source: 2. Accessing Text Corpora and Lexical Resources — https://www.nltk.org/book/ch02.html (accessed 2026-11-30)
- Publisher: NLTK Project (Natural Language Processing with Python, free online edition)
- Licence: Creative Commons Attribution-Noncommercial-No Derivative Works 3.0 United States (as stated in the online book) · Copy in repo: link only

Why this matters for nltk-expert: visitors ask which corpora NLTK has, how to compare word counts across categories, and how much text stopword removal takes out; chapter 2 gives the reader API and the reference numbers.

## Key facts
- The NLTK Brown Corpus was the first million-word electronic corpus of English, created in 1961 at Brown University, with 500 sources in 15 genre categories.
- The NLTK Gutenberg selection has 18 texts; the novel Emma (austen-emma.txt) has 192,427 words, about 5 characters per word and about 25 words per sentence.
- The NLTK Reuters corpus holds 10,788 news documents (1.3 million words) in 90 topics, split into training and test sets, and one document can belong to several overlapping categories.
- The NLTK Inaugural Address corpus has 55 texts, one per presidential address, and the year is the first four characters of each file name.
- NLTK corpus readers share one API: fileids(), categories(), raw(), words(), sents(), abspath(), encoding(), open(), root and readme(), and raw/words/sents accept fileids= or categories= to restrict the text.
- NLTK ConditionalFreqDist is built from (condition, event) pairs and holds one FreqDist per condition; it offers conditions(), indexing by condition, tabulate() and plot(), both taking conditions= and samples=.
- NLTK book chapter 2 compares modal verbs in Brown news with a ConditionalFreqDist: "will" is the most frequent modal in news (389 lowercased), while "could" is the most frequent in romance (193).
- The NLTK stopwords corpus is loaded with stopwords.words('english'); the book's corpus table lists 2,400 stopwords for 11 languages.
- NLTK book chapter 2 computes content_fraction on the Reuters corpus as about 0.736, meaning stopword removal takes out more than a quarter of the words.
- The NLTK names corpus has about 8,000 first names in female.txt and male.txt, used later in the book for gender classification.
- The NLTK CMU Pronouncing Dictionary has 133,737 US English entries for speech synthesisers; "fire" has two pronunciations, F AY1 ER0 and F AY1 R.
- The NLTK Swadesh corpus holds lists of about 200 common words in 24 languages, identified by two-letter ISO 639 codes.
- NLTK book Table 1.2 sizes: Penn Treebank sample 40k words, CoNLL 2000 chunking 270k words, NPS Chat 10k posts and WordNet 3.0 about 145k synonym sets.

## How to apply it here
- Use a ConditionalFreqDist when a visitor wants word counts compared across agents, pages or categories, with one condition per source.
- Quote the Reuters content_fraction figure to explain why stopword removal changes a frequency table so much.
- The NLP Lab module is pinned to punkt_tab, stopwords and vader_lexicon, so the Brown, Reuters and Gutenberg figures here come from the book, not from the live box.
