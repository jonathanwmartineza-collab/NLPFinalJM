# Evaluating ranked results: precision at k, MAP, R-precision, ROC and NDCG

- Source: Evaluation of ranked retrieval results (Introduction to Information Retrieval, online edition) — https://nlp.stanford.edu/IR-book/html/htmledition/evaluation-of-ranked-retrieval-results-1.html (accessed 2026-11-30)
- Publisher: Cambridge University Press / Stanford NLP Group (book's official free online edition)
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for nlp-evaluator: a retrieval step that picks the best-matching knowledge bullets must be graded as a ranking; this chapter of the standard IR textbook defines the ranking metrics exactly.

## Key facts
- Interpolated precision at recall level r is the highest precision found at any recall level r′ ≥ r, which removes the saw-tooth shape of a raw precision-recall curve.
- 11-point interpolated average precision measures interpolated precision at recall 0.0, 0.1, … 1.0 and averages across queries; it was used in the first 8 TREC Ad Hoc evaluations.
- Average precision for one query is the mean of the precision values measured after each relevant document is retrieved; a relevant document never retrieved contributes a precision of 0.
- Mean Average Precision (MAP) averages per-query average precision over all queries, giving each query equal weight; it approximates the area under the uninterpolated precision-recall curve.
- MAP for a single system often ranges from about 0.1 to 0.7 across queries, so a test collection must be large and diverse; a representative TREC system scored MAP 0.2553 over 50 queries.
- Precision at k measures precision in the top k results (for example 10 or 30) and needs no count of all relevant documents, but it is the least stable common measure and averages poorly.
- R-precision is the precision of the top |Rel| results, where |Rel| is the number of known relevant documents; at that cutoff precision equals recall, so it is the break-even point.
- R-precision lets a perfect system score 1 on every query, whereas precision at 20 can be at most 0.4 when only 8 documents are relevant; R-precision correlates highly with MAP.
- An ROC curve plots the true positive rate (sensitivity, equal to recall) against the false positive rate fp/(fp+tn), which is 1 − specificity; its aggregate measure is the area under the curve.
- The IR book warns that precision-recall curves are sometimes wrongly called ROC curves, and that ROC plots compress the useful low-recall region into a small corner.
- NDCG handles graded (non-binary) relevance over the top k results: each rank m adds (2^R − 1) / log2(1 + m), and a factor Z normalises the sum so a perfect ranking scores 1.
- NDCG at k sums only to the number of results actually retrieved when fewer than k are returned.

## How to apply it here
- Grade a bullet retriever with precision at k (k equal to the number of bullets passed to the model) plus MAP or NDCG over a fixed set of gold questions.
- Use NDCG when gold labels are graded (exact answer, related, irrelevant); use MAP or R-precision when labels are binary.
- Count questions where no relevant bullet exists separately, since the site should answer that its notes do not cover them.
