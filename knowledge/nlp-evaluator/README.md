# Knowledge index: nlp-evaluator

Read this index first, then the notes that fit the task. Name the notes you used in your answer.

## Quick reference
- Follow the nlp-eval skill for the procedure; any required FAIL means FAIL, any required NOT RUN means PARTIAL.
- NER: score exact (span + label) matches; precision, recall, F1, plus per label.
- spaCy cross-check: `Example.from_dict(nlp.make_doc(text), {"entities": [(start, end, label)]})` then `nlp.evaluate(examples)` gives ents_p, ents_r, ents_f, ents_per_type.
- VADER sign is the hard test (thresholds plus/minus 0.05); published compounds are a regression check.
- Frequency/collocation sanity: no stopwords or punctuation in top words; planted pairs rank high; the app ranks pairs by likelihood ratio only (corpus `min_freq` 4); PMI, if ever added, needs a frequency filter.
- Existing evidence sources: tests/python (pytest on nltk_core and the built JSON) and tests/node/pyodide-nltk.mjs (live Pyodide path, parity with nltk.json).
- Every panel labeled exactly "NLTK" or "spaCy" (the page's `Lib` badge; the JSON has no `engine` field); live box: cold 30 s, warm 2 s, parity with the build JSON.

## Notes
- [Evaluating NER: gold labels, precision, recall, F1 and spaCy's Scorer](ner-evaluation.md): gold sets, P/R/F1, spaCy Scorer and Language.evaluate, minimal gold set, pitfalls. Read for check C.
- [NLTK sanity checks and NLP Lab acceptance tests](nltk-sanity-and-acceptance.md): VADER reference sentences, frequency and collocation invariants, labeling rule, live box test. Read for checks B, D, E and F.
- [BLEU: clipped n-gram precision, brevity penalty and what a score means](bleu-metric-paper.md): How BLEU works: clipped precision, brevity penalty, references, significance.
- [CheckList: behavioural testing of NLP models with MFT, INV and DIR tests](checklist-behavioral-testing.md): Writing targeted gold tests (MFT, INV, DIR) for sentiment and NER behaviour.
- [Classification metrics in practice: micro, macro and weighted averaging, balanced accuracy, kappa, top-k](classification-metrics-averaging.md): Micro vs macro vs weighted F1, balanced accuracy, kappa, confusion layout.
- [CoNLL-2003 NER shared task: entity types, data, exact-match F1 and baselines](conll-2003-ner-shared-task.md): Standard exact-match NER scoring, CoNLL-2003 data, labels and F1 baselines.
- [Inter-annotator agreement: percent agreement, S, pi, kappa and Krippendorff's alpha](inter-annotator-agreement.md): Checking gold labels: percent agreement vs kappa, pi, alpha and thresholds.
- [NLTK metrics for grading: accuracy, set precision and recall, confusion matrix, distances, windowdiff](nltk-metrics-howto.md): NLTK scoring functions with reference outputs: P/R/F sets, confusion, distances.
- [Evaluating ranked results: precision at k, MAP, R-precision, ROC and NDCG](ranked-retrieval-metrics.md): Grading retrieval or ranking: precision at k, MAP, R-precision, ROC, NDCG.
- [ROUGE: recall-oriented n-gram, LCS and skip-bigram scores for summaries](rouge-metric-paper.md): ROUGE-N, ROUGE-L, ROUGE-S/SU definitions and which variant suits which task.
- [Statistical significance testing in NLP: choosing and reporting a test](significance-testing-in-nlp.md): Is a score difference real? Choosing t-test, McNemar, bootstrap, randomization.
- [How VADER was validated: lexicon ratings, measured heuristics and benchmark results](vader-paper-validation.md): Evidence that VADER scores are right: lexicon ratings, rules, F1 0.96 on tweets.
- [NLP final architecture](../_shared/nlp-final-architecture.md): where each part runs, file map, owners.
- [Testing and evidence](../_shared/testing-and-evidence.md)
- [This website: how to use the experts and where their answers come from](../_shared/this-site-how-answers-work.md): grounded answers, sources, getting started, troubleshooting.
- [This website: privacy note](../_shared/this-site-privacy.md): what stays on the device, what the site stores, the model download.
- [This website: the NLP Lab](../_shared/this-site-nlp-lab.md): what NLTK and spaCy do here and where each runs.
- [This website: the on-device AI models](../_shared/this-site-models.md): Quality and Lite tiers, sizes, licences.

Maintained by the knowledge-curator (source-notes skill). Last reviewed 2026-11-30.
