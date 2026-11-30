# ROUGE: recall-oriented n-gram, LCS and skip-bigram scores for summaries

- Source: ROUGE: A Package for Automatic Evaluation of Summaries (Text Summarization Branches Out, 2004) — https://aclanthology.org/W04-1013.pdf (accessed 2026-11-30)
- Publisher: Association for Computational Linguistics (ACL Anthology)
- Licence: CC BY-NC-SA 3.0 (ACL Anthology statement for papers before 2016) · Copy in repo: link only

Why this matters for nlp-evaluator: visitors ask how summaries or generated answers are scored and which ROUGE variant to use; the original ROUGE paper defines each variant and reports how well each tracks human judgement.

## Key facts
- ROUGE-N is n-gram recall between a candidate summary and a set of reference summaries: matched n-grams divided by the total n-grams in the references.
- ROUGE with multiple references takes the maximum pairwise score; the ROUGE package also uses jackknifing, averaging the best scores over M sets of M−1 references.
- ROUGE-L scores the longest common subsequence (LCS) as an F-measure; it is 1 for identical texts and 0 when the LCS is empty, and DUC set beta very large so only recall counted.
- ROUGE-L at summary level uses the union of LCS matches across candidate sentences for each reference sentence, rather than the single best pairwise LCS.
- ROUGE-W is a weighted LCS that rewards consecutive matches over scattered ones, using a weighting function f with f(x+y) > f(x)+f(y); the evaluations use k to the power 1.2 (ROUGE-W-1.2).
- ROUGE-S counts skip-bigrams, any in-order word pair with gaps allowed; a 4-word sentence has C(4,2) = 6 skip-bigrams, and a maximum skip distance (ROUGE-S4, ROUGE-S9) limits the gap.
- ROUGE-SU adds unigrams to ROUGE-S so a candidate with no skip-bigram match can still get credit.
- The ROUGE paper evaluates 17 measures on DUC 2001, 2002 and 2003 against human content-coverage scores, using Pearson correlation with a 95% critical value of 0.632 and bootstrap confidence intervals.
- ROUGE on 100-word single-document summaries reaches Pearson correlations around 0.84 to 0.85 on DUC 2001 and 0.98 to 0.99 on most DUC 2002 settings.
- ROUGE on very short DUC 2003 summaries: ROUGE-1 0.96, ROUGE-L 0.97 and ROUGE-SU4 0.97, while ROUGE-2 drops to 0.75.
- The ROUGE paper concludes ROUGE-2, ROUGE-L, ROUGE-W and ROUGE-S suit single-document summaries, and ROUGE-1, ROUGE-L, ROUGE-W, ROUGE-SU4 and ROUGE-SU9 suit very short summaries.
- The ROUGE paper finds multi-document correlations rarely reach the high 0.9s, stopword exclusion usually improves correlation, and multiple references increase correlation with humans.

## How to apply it here
- Name the exact variant (ROUGE-1, ROUGE-2, ROUGE-L, ROUGE-SU4) and whether stemming and stopword removal were used for every reported ROUGE score.
- Use several references when possible; the paper shows correlation with human judges improves with more references.
- Treat a ROUGE score as a recall-type proxy for content overlap, not proof that an answer is correct or grounded.
