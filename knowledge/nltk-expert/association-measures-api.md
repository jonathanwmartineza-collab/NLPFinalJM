# NLTK association measures for collocations (nltk.metrics.association)

- Source: nltk.metrics.association module — https://www.nltk.org/api/nltk.metrics.association.html (accessed 2026-11-30)
- Publisher: NLTK Project
- Licence: unconfirmed (NLTK Project documentation; page states no licence) · Copy in repo: link only

Why this matters for nltk-expert: visitors ask which score ranks collocations and what PMI, likelihood ratio or chi-square actually measure; this API page lists every measure NLTK offers and the counts each one takes.

## Key facts
- NLTK nltk.metrics.association provides BigramAssocMeasures, TrigramAssocMeasures and QuadgramAssocMeasures, all built on the abstract NgramAssocMeasures class.
- NLTK ContingencyMeasures wraps an association-measures class so its scoring functions take contingency-table cell values instead of marginal counts.
- NLTK bigram scoring functions take marginals in the form score(n_ii, (n_ix, n_xi), n_xx): n_ii is the count of the bigram, n_ix the count of w1 with anything, n_xi the count of anything with w2, and n_xx the total number of bigrams.
- NLTK BigramAssocMeasures.raw_freq scores n-grams by their frequency alone.
- NLTK BigramAssocMeasures.pmi computes pointwise mutual information following the statistical NLP textbook section the docs cite (5.4).
- NLTK BigramAssocMeasures.likelihood_ratio computes the likelihood-ratio statistic following the textbook section the docs cite (5.3.4).
- NLTK BigramAssocMeasures.student_t applies Student's t test under an independence hypothesis for the unigrams (textbook section 5.3.1 cited in the docs).
- NLTK BigramAssocMeasures.chi_sq computes Pearson's chi-square (textbook section 5.3.3 cited in the docs); for bigrams it equals phi_sq multiplied by the number of bigrams.
- NLTK BigramAssocMeasures.phi_sq is the square of the Pearson correlation coefficient, and BigramAssocMeasures.dice is Dice's coefficient.
- NLTK BigramAssocMeasures.fisher runs Fisher's exact test; the page describes it as less sensitive to small counts than PMI or chi-square but more expensive, and it requires scipy.
- NLTK NgramAssocMeasures.mi_like is a mutual-information variant with a power argument defaulting to 3, and it takes no logarithm of the result.
- NLTK NgramAssocMeasures also offers poisson_stirling (the Poisson-Stirling measure) and jaccard (the Jaccard index).

## How to apply it here
- Name the measure next to every collocation list; PMI, likelihood ratio and raw frequency give different top pairs from the same text.
- On small texts, combine a frequency filter with likelihood_ratio, because PMI rewards pairs seen only once.
- Avoid fisher in a browser runtime unless scipy is available there; the other measures need only NLTK.
