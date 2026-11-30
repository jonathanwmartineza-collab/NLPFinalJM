# Tokens, types, lexical diversity and frequency in the NLTK book (chapter 1)

- Source: 1. Language Processing and Python — https://www.nltk.org/book/ch01.html (accessed 2026-11-30)
- Publisher: NLTK Project (Natural Language Processing with Python, free online edition)
- Licence: Creative Commons Attribution-Noncommercial-No Derivative Works 3.0 United States (as stated on the page) · Copy in repo: link only

Why this matters for nltk-expert: visitors ask what a token, a type or a collocation is and why counts look the way they do; chapter 1 of the NLTK book gives the textbook definitions and worked numbers to check against.

## Key facts
- NLTK book chapter 1 defines a token as a sequence of characters treated as a group, and a word type as the form or spelling of a word independent of its occurrences in a text.
- NLTK book chapter 1 example: the phrase "to be or not to be" has six tokens but only four distinct word types, because "to" and "be" each occur twice.
- NLTK book chapter 1 reports that the Book of Genesis (text3) has 44,764 tokens and 2,789 distinct types, using len(text3) and len(set(text3)).
- Lexical diversity in the NLTK book is defined as len(set(text)) / len(text); Genesis scores about 0.062 (each type used about 16 times on average) and the chat corpus text5 about 0.135.
- NLTK book Table 1.1 gives Brown Corpus lexical diversity per genre: humor 0.231, science fiction 0.223, religion 0.162, skill and hobbies 0.145, press reportage 0.143, romance 0.121.
- NLTK FreqDist on Moby Dick (text1) reports 19,317 samples (types) and 260,819 outcomes (tokens); the top items are the comma (18,713), "the" (13,721) and the full stop (6,862), and "whale" occurs 906 times.
- NLTK book chapter 1 notes that the 50 most frequent words of Moby Dick account for nearly half of the book, which is why raw frequency lists are dominated by function words and punctuation.
- Collocations in the NLTK book are sequences of words that occur together unusually often: "red wine" is a collocation, "the wine" is not.
- NLTK bigrams(['more', 'is', 'said', 'than', 'done']) returns four adjacent pairs, from ('more', 'is') to ('than', 'done'); n tokens give n-1 bigrams.
- NLTK text4.collocations() on the Inaugural Address corpus surfaces pairs such as "United States", "fellow citizens", "four years" and "Vice President".
- NLTK Text.concordance shows every occurrence of a word in context (text1.concordance("monstrous") finds 11 matches); Text.similar lists words that appear in the same contexts; Text.common_contexts lists contexts shared by two words.
- NLTK book chapter 1 selects "fine-grained" words with a comprehension, for example words longer than 7 characters that occur more than 7 times, combining length and frequency filters.
- NLTK book Table 4.2 lists Python string tests used to filter tokens: startswith, endswith, islower, isupper, isalpha, isalnum, isdigit and istitle.

## How to apply it here
- When explaining a word count, report tokens, types and type/token ratio together, as chapter 1 does, so a student can recompute them.
- Explain stopword removal with the Moby Dick numbers: without filtering, the top of a FreqDist is punctuation and "the", not content words.
- Filter tokens with isalpha() and lowercase before counting, and state that choice next to the counts.
