# NLTK metrics for grading: accuracy, set precision and recall, confusion matrix, distances, windowdiff

- Source: Sample usage for metrics — https://www.nltk.org/howto/metrics.html (accessed 2026-11-30)
- Publisher: NLTK Project
- Licence: unconfirmed (NLTK Project documentation; page states no licence) · Copy in repo: link only

Why this matters for nlp-evaluator: grading the NLP Lab in Python can use NLTK's own scoring functions; this HOWTO gives each function with reference outputs, so a grader can check its scorer before trusting it.

## Key facts
- NLTK nltk.metrics.accuracy compares two equal-length sequences position by position; tags "DET NN VB DET JJ NN NN IN DET NN" against "DET VB VB DET NN NN NN IN DET NN" give 0.8.
- NLTK nltk.metrics precision, recall and f_measure take sets, not sequences; on the sets of those same tag lists they give precision 1.0, recall 0.8 and F-measure about 0.889.
- NLTK set-based precision and recall ignore order and duplicates, so they suit "were the right entities found" questions but not token-by-token tagging accuracy.
- NLTK ConfusionMatrix(reference, test) reports per-label scores; in the HOWTO, label "e" has 6 true positives, 3 false negatives and 1 false positive, giving recall 0.667, precision 0.857 and F-measure 0.75.
- NLTK ConfusionMatrix.pretty_format accepts sort_by_count=True, truncate=10 and values_in_chart=False to make large matrices readable.
- NLTK edit_distance counts insertions, deletions and substitutions; edit_distance("rain", "shine") is 3.
- NLTK edit_distance_align returns the alignment path as index pairs, for example aligning "rain" with "brainy" from (0, 0) to (4, 6).
- NLTK set distances on {1,2,3,4} versus {3,4,5}: binary_distance 1.0, jaccard_distance 0.6 and masi_distance 0.868.
- NLTK spearman_correlation compares two rankings given as dictionaries; ranks e-t-a versus e-a-t give 0.5.
- NLTK windowdiff scores text segmentation with a sliding window: identical segmentations give 0.0, and comparing against all-boundary segmentation can give 1.0, with window 3 in the HOWTO.
- NLTK BigramAssocMeasures examples in the metrics HOWTO confirm raw_freq equals the bigram count divided by the total number of bigrams N.

## How to apply it here
- Use set-based precision and recall for entity rows (gold entity set versus predicted set), and sequence accuracy only for aligned token tags.
- Print a ConfusionMatrix with each failing grade so the owner sees which labels are confused.
- Before trusting a custom scorer, run it on the HOWTO's reference inputs and confirm it reproduces 0.8, 1.0, 0.8 and 0.889.
