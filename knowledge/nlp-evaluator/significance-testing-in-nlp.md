# Statistical significance testing in NLP: choosing and reporting a test

- Source: The Hitchhiker's Guide to Testing Statistical Significance in Natural Language Processing (ACL 2018) — https://aclanthology.org/P18-1128.pdf (accessed 2026-11-30)
- Publisher: Association for Computational Linguistics (ACL Anthology)
- Licence: CC BY 4.0 (ACL Anthology statement for papers from 2016) · Copy in repo: link only

Why this matters for nlp-evaluator: visitors ask whether a small score difference between two systems is real; this ACL paper sets out which significance test to use and how often NLP papers skip the step.

## Key facts
- The Hitchhiker's Guide frames significance as a one-sided test on δ = M(A,X) − M(B,X), the score difference between systems A and B on dataset X, with H0 that δ ≤ 0.
- The Hitchhiker's Guide defines the p-value as the probability of a difference at least as large as observed under H0, and rejects H0 only if the p-value is below a significance level α fixed in advance.
- The Hitchhiker's Guide says to use a parametric test only when the distribution of the test statistic is known, and a non-parametric test otherwise.
- The Hitchhiker's Guide names Shapiro-Wilk, Kolmogorov-Smirnov and Anderson-Darling as tests for checking normality before using a parametric test such as the paired t-test.
- The Hitchhiker's Guide notes the paired t-test is often used for accuracy-like measures, while F-score, BLEU, METEOR and ROUGE are commonly assumed non-normal.
- McNemar's test, per the Hitchhiker's Guide, compares paired binary outcomes in a 2×2 contingency table and suits binary classification; Cochran's Q generalises it.
- The Wilcoxon signed-rank test, per the Hitchhiker's Guide, ranks absolute differences with their signs and is more powerful than the sign test, which ignores the size of differences.
- Approximate randomization (permutation) and the paired bootstrap are sampling-based tests that use actual metric values; the Hitchhiker's Guide notes the bootstrap is less effective on small test sets.
- The Hitchhiker's Guide decision tree: known distribution, use a parametric test; otherwise small data, use bootstrap or randomization; very large data, use a sampling-free non-parametric test.
- The Hitchhiker's Guide survey found 117 of 180 experimental ACL 2017 papers (about 65%) did not report significance, and 21 that did never named the test.
- The Hitchhiker's Guide found only 3 of 110 ACL 2017 papers needing a multiple-comparison correction applied one, all using Bonferroni.
- The Hitchhiker's Guide warns that most tests assume independent examples, while NLP test sets often hold dependent sentences, and that cross-validation folds are not independent.

## How to apply it here
- Before declaring one system better, name the test, the α level and the p-value; a bare score gap is not evidence.
- For F1, BLEU or ROUGE gaps on small gold sets, prefer a paired bootstrap or approximate randomization over a t-test.
- When comparing many settings at once, apply a multiple-comparison correction and say which one.
