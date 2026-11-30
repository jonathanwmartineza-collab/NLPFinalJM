# Part-of-speech tagging in NLTK: tagsets, n-gram taggers, backoff and accuracy (NLTK book chapter 5)

- Source: 5. Categorizing and Tagging Words — https://www.nltk.org/book/ch05.html (accessed 2026-11-30)
- Publisher: NLTK Project (Natural Language Processing with Python, free online edition)
- Licence: Creative Commons Attribution-Noncommercial-No Derivative Works 3.0 United States (as stated in the online book) · Copy in repo: link only

Why this matters for nltk-expert: visitors ask what POS tags mean, how NLTK taggers work and how accurate they are; chapter 5 gives the tagsets and measured accuracies for each tagger.

## Key facts
- NLTK nltk.pos_tag on "And now for something completely different" returns the Penn Treebank tags CC, RB, IN, NN, RB and JJ.
- The NLTK universal tagset has 12 tags: ADJ, ADP, ADV, CONJ, DET, NOUN, NUM, PRT, PRON, VERB, "." for punctuation and X for other.
- NLTK tagged corpora can be mapped to the universal tagset with tagset='universal', for example brown.tagged_words(tagset='universal').
- In the Brown news category with universal tags, NOUN is the most common tag (30,640), followed by VERB (14,399), ADP (12,355), punctuation (11,928) and DET (11,389).
- NLTK book chapter 5 baseline: a DefaultTagger that tags every word NN scores about 0.131 accuracy on Brown news, and a regular-expression suffix tagger about 0.203.
- NLTK book chapter 5 lookup tagger built from the 100 most frequent words reaches about 0.456 accuracy on Brown news.
- An NLTK UnigramTagger scores about 0.935 when tested on its own training data, but about 0.812 with a proper 90% train and 10% test split; testing on training data overstates accuracy.
- An NLTK BigramTagger used alone scores only about 0.102 on unseen test sentences, because one unseen context blocks the rest of the sentence: the sparse-data problem.
- NLTK backoff chaining (BigramTagger backing off to UnigramTagger backing off to DefaultTagger NN) raises accuracy to about 0.845 on the Brown news test split.
- NLTK n-gram taggers accept cutoff, for example BigramTagger(train, cutoff=2, backoff=t1), which discards contexts seen only once or twice.
- NLTK book chapter 5 suggests mapping rare or unknown words to a special UNK token so context taggers can learn how unknown words behave.
- NLTK book chapter 5 finds about 1 in 20 (0.049) trigram contexts ambiguous in training data, an upper bound on trigram tagger accuracy; confusion matrices show which tags get mixed up.
- NLTK Brill (transformation-based) tagging starts from a rough tagging and learns readable correction rules of the form "replace T1 with T2 in context C", scored by fixes minus new errors.
- NLTK trained taggers can be saved with pickle and reloaded later instead of retraining.

## How to apply it here
- Always report tagger accuracy on held-out text; quote the unigram 0.935 versus 0.812 gap when a visitor tests on training data.
- Explain a wrong tag by naming the tagset in use (Penn Treebank versus universal) before discussing the error.
- The NLP Lab module is pinned to the punkt_tab, stopwords and vader_lexicon data, so check that tagger data is installed before promising POS tags; if it is not, say so instead of guessing.
