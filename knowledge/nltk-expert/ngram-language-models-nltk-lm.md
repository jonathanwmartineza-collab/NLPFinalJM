# N-gram language models in NLTK (nltk.lm): padding, vocabulary, scores, perplexity

- Source: nltk.lm package — https://www.nltk.org/api/nltk.lm.html (accessed 2026-11-30)
- Publisher: NLTK Project
- Licence: unconfirmed (NLTK Project documentation; page states no licence) · Copy in repo: link only

Why this matters for nltk-expert: visitors ask how NLTK predicts the next word, what perplexity means and why unknown words matter; the nltk.lm tutorial gives the pipeline and checkable outputs.

## Key facts
- NLTK nltk.lm pad_both_ends(sentence, n=2) adds the start symbol <s> and end symbol </s>, turning a, b, c into <s>, a, b, c, </s>.
- NLTK nltk.lm everygrams(tokens, max_len=2) returns all unigrams and bigrams of a padded sentence, so a model can back off to shorter n-grams.
- NLTK nltk.lm padded_everygram_pipeline(order, text) returns two lazy iterators, the training n-grams and the vocabulary stream, which are only consumed when the model is fitted.
- NLTK nltk.lm Vocabulary(words, unk_cutoff=2) keeps only words seen at least twice; rarer and unseen words are looked up as the label <UNK>.
- NLTK nltk.lm MLE(2) is a maximum-likelihood bigram model trained with lm.fit(train, vocab); in the tutorial the fitted vocabulary has 9 items and lm.counts holds 24 n-grams of 2 orders.
- NLTK nltk.lm lm.score("b", ["a"]) gives the probability of b after a (0.5 in the tutorial), and lm.logscore gives the base-2 log of that probability.
- NLTK nltk.lm maps unseen words to <UNK>, so lm.score("aliens") equals lm.score("<UNK>").
- NLTK nltk.lm lm.entropy(test_ngrams) and lm.perplexity(test_ngrams) evaluate a model; in the tutorial the test set gives entropy about 1.2925 and perplexity about 2.4495, which is 2 to the power of the entropy.
- NLTK nltk.lm lm.generate(n, random_seed=3) produces reproducible text; text_seed sets the starting context, and an n-gram model only uses the last n-1 words of context.
- NLTK nltk.lm model classes: MLE, Lidstone (needs gamma), Laplace (Lidstone with gamma 1), KneserNeyInterpolated (default discount 0.1), WittenBellInterpolated, AbsoluteDiscountingInterpolated (default discount 0.75) and StupidBackoff (default alpha 0.4).
- NLTK nltk.lm StupidBackoff scores do not sum to 1 within an order, so StupidBackoff is not a true probability model.

## How to apply it here
- Explain perplexity as the average branching factor: lower is better, and it is 2 raised to the cross-entropy in bits.
- Fix random_seed whenever generated text appears in tests or reports so results repeat.
- On small texts, try a smoothed class from the nltk.lm list (Laplace, Lidstone, Kneser-Ney or Witten-Bell) and compare perplexity on held-out sentences against MLE.
