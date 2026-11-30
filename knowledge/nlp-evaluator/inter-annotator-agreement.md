# Inter-annotator agreement: percent agreement, S, pi, kappa and Krippendorff's alpha

- Source: Survey Article: Inter-Coder Agreement for Computational Linguistics (Computational Linguistics 34(4), 2008) — https://aclanthology.org/J08-4004.pdf (accessed 2026-11-30)
- Publisher: Association for Computational Linguistics / MIT Press (ACL Anthology)
- Licence: CC BY-NC-SA 3.0 (ACL Anthology statement for papers before 2016) · Copy in repo: link only

Why this matters for nlp-evaluator: gold labels are only as good as the people who made them; this survey explains how to measure whether two or more annotators agree beyond chance before a gold set is trusted.

## Key facts
- Observed agreement Ao is the share of items on which coders give the same label; the inter-coder agreement survey warns that raw percent agreement is biased toward label sets with few or dominant categories.
- The inter-coder agreement survey example: when 95% of items are one label, chance alone gives 90.5% agreement, so an observed 90% agreement is worse than chance.
- Chance-corrected agreement coefficients S, pi, kappa and alpha all share the form (Ao − Ae) / (1 − Ae), where Ae is the agreement expected by chance.
- Bennett's S assumes every category is equally likely, so expected agreement Ae = 1/k for k categories; in the survey's Table 1 example S = 0.4.
- Scott's pi estimates chance from one pooled label distribution for all coders, while Cohen's kappa uses a separate distribution per coder; in the Table 1 example pi ≈ 0.341 and kappa ≈ 0.348.
- Scott's pi is never larger than Cohen's kappa on the same data, because pi's expected agreement is always at least kappa's.
- Fleiss's multi-coder coefficient (often called Fleiss's kappa) generalises Scott's pi, not Cohen's kappa, to more than two coders.
- Krippendorff's alpha is 1 − Do/De using a distance function between labels; with the nominal distance it nearly equals multi-pi, differing by a small-sample correction.
- Weighted coefficients such as Krippendorff's alpha and Cohen's weighted kappa give partial credit for near-miss labels, but the survey warns their values depend on the chosen weights and are harder to interpret.
- In skewed data, the inter-coder agreement survey shows agreement on the rare categories drives pi and kappa, so a high Ao can still give a low coefficient.
- The Landis and Koch scale splits agreement values at 0.2, 0.4, 0.6 and 0.8 into slight, fair, moderate and substantial bands, with 1.0 as perfect.
- Krippendorff's rule, quoted in the survey, treats values above 0.8 as good reliability and 0.67 to 0.8 as allowing only tentative conclusions; some authors ask for 0.9.
- The inter-coder agreement survey recommends a single-distribution coefficient (pi or alpha) for reliability, more than two coders, and confidence intervals (bootstrapping for alpha) over significance against chance.

## How to apply it here
- Before using a hand-made gold set as the reference, have at least two people label it and report kappa or alpha, not percent agreement.
- Treat gold rows where annotators disagree as ambiguous and exclude or adjudicate them, rather than counting model "failures" on them.
- When reporting agreement on sentiment labels, name the coefficient and the number of coders.
