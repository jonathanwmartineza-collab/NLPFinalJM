# Processing raw text in NLTK: Unicode, regex tokenizing, stemmers, lemmatiser, segmentation (NLTK book chapter 3)

- Source: 3. Processing Raw Text — https://www.nltk.org/book/ch03.html (accessed 2026-11-30)
- Publisher: NLTK Project (Natural Language Processing with Python, free online edition)
- Licence: Creative Commons Attribution-Noncommercial-No Derivative Works 3.0 United States (as stated in the online book) · Copy in repo: link only

Why this matters for nltk-expert: visitors ask how text is cleaned, tokenised and normalised before counting; chapter 3 gives the regex rules, stemmer behaviour and segmentation facts.

## Key facts
- NLTK book chapter 3 notes that Python 3 source is UTF-8 by default; decoding turns bytes into Unicode and encoding turns Unicode into bytes, and files in other encodings need open(path, encoding=...).
- NLTK book chapter 3 reads Crime and Punishment from Project Gutenberg: 1,176,893 raw characters and 254,354 tokens after word_tokenize, before the Gutenberg header and footer are trimmed with find and rfind.
- NLTK book Table 3.3 regex meta-characters: . any character, ^ and $ anchors, [abc] sets, | disjunction, * zero or more, + one or more, ? optional, {m,n} repeat counts, and parentheses for scope.
- NLTK book chapter 3 advises raw strings (r'...') for regex patterns so backslashes reach the re module unchanged.
- In NLTK book chapter 3, re.split(r'\W+') leaves empty strings at both ends, so re.findall(r'\w+') is the cleaner way to pull word tokens out of raw text.
- NLTK regexp_tokenize with a verbose (?x) pattern turns "That U.S.A. poster-print costs $12.40..." into That, U.S.A., poster-print, costs, $12.40 and the ellipsis.
- NLTK regexp_tokenize with gaps=True treats the pattern as the separator between tokens, the same as re.split.
- NLTK book chapter 3 shows Porter and Lancaster disagree: Porter maps "lying" to "lie" and "women" stays "women", while Lancaster gives "wom" and leaves "lying"; the book recommends Porter for search indexing.
- NLTK WordNetLemmatizer removes affixes only when the result is in its dictionary, so it is slower than a stemmer; it turns "women" into "woman" but does not handle "lying".
- NLTK book chapter 3 states that stemming is not a well-defined process, so the stemmer should be chosen for the application.
- NLTK book chapter 3 measures 20.25 words per sentence on average in the Brown Corpus, and NLTK's sent_tokenize uses the Punkt segmenter, which must cope with full stops in abbreviations such as U.S.A.
- NLTK book chapter 3 suggests normalising contractions such as "didn't" into two tokens (did and n't) with a lookup table, since the right tokenisation depends on the application.
- NLTK book chapter 3 frames word segmentation as a 0/1 boundary string one character shorter than the text, scored by lexicon size plus text size, with simulated annealing reaching a score of 43.

## How to apply it here
- State the tokeniser and normalisation steps (lowercase, isalpha, stopwords) beside any count, since each step changes the numbers.
- For search or topic matching, prefer Porter stems; for a readable vocabulary list, prefer WordNet lemmas with a part-of-speech tag.
- Evaluate a tokeniser by listing tokens not found in a wordlist, as the chapter does, rather than eyeballing output.
