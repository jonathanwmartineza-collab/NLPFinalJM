# Classification metrics in practice: micro, macro and weighted averaging, balanced accuracy, kappa, top-k

- Source: Metrics and scoring: quantifying the quality of predictions (scikit-learn user guide) — https://scikit-learn.org/stable/modules/model_evaluation.html (accessed 2026-11-30)
- Publisher: scikit-learn developers (official documentation)
- Licence: unconfirmed (no licence stated in the text read) · Copy in repo: link only

Why this matters for nlp-evaluator: three-class sentiment and multi-label NER results are summarised with averaged precision, recall and F1, and the averaging choice changes the number; the scikit-learn guide defines each option precisely.

## Key facts
- scikit-learn defines precision as tp / (tp + fp), the ability not to label a negative sample as positive, and recall as tp / (tp + fn), the ability to find all positive samples.
- scikit-learn F-beta is (1 + β²)·P·R / (β²·P + R); F1 (β = 1) weights precision and recall equally, and F-measure ranges from 0 (worst) to 1 (best).
- scikit-learn example: with y_true [0, 1, 0, 1] and y_pred [0, 1, 0, 0], precision is 1.0, recall 0.5 and F-beta with beta 2 is 0.55.
- scikit-learn average="micro" pools true and false positives and negatives across classes before dividing; in single-label multiclass data with all labels included, micro precision, recall and F1 all equal accuracy.
- scikit-learn average="macro" takes the unweighted mean of per-class scores, giving every class equal weight, which can over-emphasise poor results on rare classes.
- scikit-learn macro F1 is the mean of per-class F1 values, not the harmonic mean of macro precision and macro recall.
- scikit-learn average="weighted" weights each class score by its support in the true labels, and can produce an F-score that is not between precision and recall.
- scikit-learn average=None returns one score per class, and average="samples" applies only to multilabel problems.
- scikit-learn F1 on a set of only true negatives is 0 by default; the zero_division parameter changes that behaviour.
- scikit-learn balanced accuracy is the macro-average of per-class recall; a classifier that only looks good because of class imbalance drops to 1/n_classes, and adjusted=True rescales chance to 0.
- scikit-learn describes Cohen's kappa as meant for comparing two human annotators, ranging −1 to 1, with scores above 0.8 generally considered good agreement and 0 or below meaning no agreement.
- scikit-learn confusion matrices put true classes on rows and predicted classes on columns, so entry (i, j) counts items of class i predicted as class j.
- scikit-learn top_k_accuracy_score counts a prediction correct when the true label is among the k highest-scored labels; accuracy is the special case k = 1.
- scikit-learn notes that dummy estimators give a baseline value of each metric for random predictions.

## How to apply it here
- For three-class VADER grading, report per-class scores and macro F1, and say explicitly if micro F1 is shown, since it equals accuracy.
- State whether a confusion matrix has gold labels on rows, as scikit-learn does, before discussing errors.
- Compare any accuracy with a majority-class or dummy baseline, especially when neutral sentences dominate the gold set.
