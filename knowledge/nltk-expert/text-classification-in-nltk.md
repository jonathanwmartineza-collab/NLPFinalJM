# Text classification in NLTK: features, Naive Bayes, decision trees and evaluation (NLTK book chapter 6)

- Source: 6. Learning to Classify Text — https://www.nltk.org/book/ch06.html (accessed 2026-11-30)
- Publisher: NLTK Project (Natural Language Processing with Python, free online edition)
- Licence: Creative Commons Attribution-Noncommercial-No Derivative Works 3.0 United States (as stated in the online book) · Copy in repo: link only

Why this matters for nltk-expert: visitors ask how to build a sentiment or topic classifier with NLTK instead of a lexicon like VADER, and how to tell whether it works; chapter 6 gives the method and reference accuracies.

## Key facts
- NLTK book chapter 6 gender example: a NaiveBayesClassifier using only the last letter of a name scores 0.77 accuracy on a 500-name test set.
- NLTK show_most_informative_features in the gender example ranks last_letter = 'a' as female:male 33.2 to 1 and last_letter = 'k' as male:female 32.6 to 1.
- NLTK book chapter 6 warns that a "kitchen sink" feature set overfits small data: the gender classifier drops to 0.768 accuracy with too many features.
- NLTK book chapter 6 splits data three ways: training set, dev-test set for error analysis (1,000 names) and a final test set (500 names) kept untouched.
- NLTK book chapter 6 movie-review classifier uses presence of the 2,000 most frequent words as features and scores 0.81 accuracy on 100 test reviews; "outstanding" is positive 11.1 to 1.
- NLTK book chapter 6 suffix-based DecisionTreeClassifier for POS tags reaches about 0.627 accuracy, and a consecutive classifier that adds the previous tag reaches about 0.798.
- NLTK book chapter 6 punctuation classifier for sentence segmentation reaches about 0.936 accuracy, and the NPS Chat dialogue-act classifier (15 act types) about 0.67.
- NLTK book chapter 6 advises a test set of at least 100 items for balanced few-label tasks, at least 50 instances of the rarest label otherwise, and commonly about 10% of the data.
- NLTK book chapter 6 defines precision as TP/(TP+FP), recall as TP/(TP+FN) and F-measure as 2PR/(P+R); accuracy alone misleads when one label dominates.
- NLTK book chapter 6 recommends N-fold cross-validation; widely varying scores across folds signal an unreliable accuracy estimate.
- NLTK decision trees choose splits by information gain, the drop in entropy H = −Σ P(l) log2 P(l), and tend to overfit small subsets near the leaves.
- NLTK Naive Bayes assumes features are independent given the label, so correlated features get double-counted; smoothing such as Expected Likelihood Estimation (adding 0.5) avoids zero probabilities.
- NLTK maximum entropy classifiers generalise Naive Bayes with joint features fitted by iterative optimisation; the book advises conjugate gradient or BFGS over the slower GIS and IIS.

## How to apply it here
- For a small labelled set, start with NaiveBayesClassifier and a few clear features, and report held-out accuracy with precision and recall per label.
- Keep the test split untouched until the end; do error analysis on a separate dev-test split.
- Contrast with VADER: a lexicon needs no training data, while a classifier needs labelled examples but can learn domain words.
