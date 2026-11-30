# CheckList: behavioural testing of NLP models with MFT, INV and DIR tests

- Source: Beyond Accuracy: Behavioral Testing of NLP Models with CheckList (ACL 2020, arXiv version) — https://arxiv.org/pdf/2005.04118 (accessed 2026-11-30)
- Publisher: arXiv (paper published at ACL 2020)
- Licence: unconfirmed (licence not stated in the text read) · Copy in repo: link only

Why this matters for nlp-evaluator: held-out accuracy hides specific failures such as negation or name changes; CheckList gives a method for writing small targeted tests, which is exactly how a gold-example grader checks sentiment and NER behaviour.

## Key facts
- CheckList defines a Minimum Functionality Test (MFT) as a set of simple examples with expected labels that checks one behaviour within a capability, like a unit test.
- A CheckList Invariance test (INV) applies a label-preserving perturbation, such as changing a location name, and expects the prediction to stay the same.
- A CheckList Directional Expectation test (DIR) expects the prediction to move in a known direction, for example adding "You are lame." must not make sentiment more positive.
- CheckList lists capabilities to test: Vocabulary+POS, Taxonomy, Robustness, NER, Fairness, Temporal, Negation, Coreference, Semantic Role Labeling and Logic, as a non-exhaustive starting point.
- CheckList builds many test cases from templates filled with lexicons, such as "I {NEGATION} {POS_VERB} the {THING}", using the Cartesian product of the lexicon values.
- CheckList perturbations include typos by character swaps, contractions, changing person names or locations, and adding random URLs or handles.
- CheckList counts an INV failure when the predicted label changes and the probability shifts by more than 0.1, and treats positive probability between 1/3 and 2/3 as neutral.
- CheckList found a commercial sentiment model failed 76.4% of the negation MFT built from "I {NEGATION} {POS_VERB} the {THING}".
- CheckList found negation at the end of a sentence, or with neutral words between the negation and the sentiment word, failed at near 100% for all tested commercial sentiment models.
- CheckList found that changing location names flipped commercial sentiment predictions 20.8% and 14.8% of the time, and changing person names 15.1% and 9.1%.
- CheckList showed models with high benchmark accuracy (BERT-base 92.7% and RoBERTa-base 94.8% on SST-2) still failing many simple capability tests.
- In the CheckList controlled user study (18 participants, 2 hours), users with capabilities and templates wrote 13.5 tests on average versus 5.8 unaided and found 6.2 bugs versus 2.2.

## How to apply it here
- Write sentiment gold rows as MFTs per capability (negation, intensifiers, punctuation) rather than random sentences.
- For NER, add INV rows that swap person or place names and expect the same label, so a pass is not luck on one name.
- Report a failure rate per test type, not one overall accuracy figure.
