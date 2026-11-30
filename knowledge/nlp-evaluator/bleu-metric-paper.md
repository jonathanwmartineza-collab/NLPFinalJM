# BLEU: clipped n-gram precision, brevity penalty and what a score means

- Source: Bleu: a Method for Automatic Evaluation of Machine Translation (ACL 2002) — https://aclanthology.org/P02-1040.pdf (accessed 2026-11-30)
- Publisher: Association for Computational Linguistics (ACL Anthology)
- Licence: CC BY-NC-SA 3.0 (ACL Anthology statement for papers before 2016) · Copy in repo: link only

Why this matters for nlp-evaluator: visitors ask how generated text is scored against references and why a "perfect" answer can still score below 1; the original BLEU paper defines the metric exactly.

## Key facts
- BLEU modified n-gram precision clips each candidate n-gram count to the largest number of times that n-gram appears in any single reference, then divides by the total candidate n-grams.
- BLEU clipping example: the candidate "the the the the the the the" has standard unigram precision 7/7 but modified unigram precision 2/7, because "the" appears at most twice in one reference.
- BLEU is computed at corpus level: clipped n-gram counts are summed over all candidate sentences and divided by all candidate n-grams, rather than averaging sentence scores.
- BLEU combines modified precisions for n = 1 to 4 with a geometric mean and uniform weights of 1/N, with N = 4 in the baseline.
- BLEU brevity penalty: BP = 1 when the candidate corpus length c exceeds the effective reference length r, otherwise BP = e^(1 − r/c); r sums the closest reference length for each candidate sentence.
- The BLEU formula is BLEU = BP · exp(Σ wn log pn), equivalently log BLEU = min(1 − r/c, 0) + Σ wn log pn.
- BLEU ranges from 0 to 1, and few translations reach 1 unless identical to a reference, so even a human translation may score well below 1.
- BLEU scores rise with more references: a human translation scored 0.3468 against four references but 0.2571 against two, on about 500 sentences.
- The BLEU paper reports scores of 0.0527 to 0.0930 for three machine systems and 0.1934 and 0.2571 for two human translators on 500 sentences with two references.
- The BLEU paper tests significance by splitting the test set into 20 blocks of 25 sentences and running paired t-tests; a t-statistic of 1.7 or above is taken as 95% significant.
- The BLEU paper reports a correlation of 0.99 between BLEU and monolingual human judges and 0.96 with bilingual judges.
- The BLEU paper found that one randomly chosen reference per story still preserved system rankings, provided the test set is large and references come from different translators.

## How to apply it here
- Never compare BLEU scores computed with different numbers of references or different tokenisation; state both next to every score.
- Do not grade single short answers with sentence-level BLEU as a pass/fail gate; BLEU is designed as a corpus-level score.
- When two systems differ by a small BLEU margin, ask for a block-wise or paired significance test before calling one better.
