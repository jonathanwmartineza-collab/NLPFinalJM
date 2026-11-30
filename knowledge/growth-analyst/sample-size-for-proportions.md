# Sample size for testing a proportion (conversion rate)

- Source: 7.2.4.2. Sample sizes required — https://itl.nist.gov/div898/handbook/prc/section2/prc242.htm (accessed 2026-11-30)
- Publisher: NIST (National Institute of Standards and Technology), NIST/SEMATECH e-Handbook of Statistical Methods
- Licence: unconfirmed (US government publication) · Copy in repo: link only

Why this matters for growth-analyst: "how many visitors do I need?" is the most common A/B test question. The NIST handbook gives the standard normal-approximation formula for detecting a change in a proportion, with a worked example.

## Key facts
- The NIST e-Handbook derives sample size for testing proportions with the normal approximation, even though the sampling distribution of a proportion is actually binomial.
- The NIST proportion test is framed as null hypothesis p = p0 against the alternative p ≠ p0, where p is the proportion of interest (defectives in the handbook, conversions in an A/B test).
- In the NIST formula, delta (δ) is the change in the proportion to detect, defined as the absolute difference between p1 and p0; this is the minimum detectable effect.
- The NIST formula sets the significance level as alpha (chance of rejecting a true null) and the statistical power as 1 minus beta (chance of detecting a real change of size δ).
- NIST two-sided minimum sample size: N is at least the square of [z(1−α/2) times the square root of p0(1−p0) plus z(1−β) times the square root of p1(1−p1)] divided by δ.
- NIST one-sided minimum sample size uses the same formula with z(1−α) in place of z(1−α/2).
- The NIST handbook recommends a continuity correction: N = N′ + 1/δ, where N′ is the sample size from the basic formula.
- NIST worked example: baseline proportion 10%, detect a rise to 20% (δ = 0.10), one-sided test at 5% significance with a 10% risk of missing the change.
- In the NIST worked example the critical values are z(0.95) = 1.645 and z(0.90) = 1.282.
- The NIST worked example gives a minimum sample size of about 102, or 112 with the continuity correction.
- The NIST formula shows sample size grows with the inverse square of δ, so halving the detectable change roughly quadruples the sample needed.

## How to apply it here
- Before an A/B test, agree the baseline conversion, the minimum detectable effect, alpha (often 5%) and power (often 80% or 90%), then compute N per variant.
- Use the two-sided formula by default, since a change can make conversion worse as well as better.
- Compare N per variant with weekly traffic; if the test would run for months, raise the detectable effect or test a bigger change.
- Note that this handbook page covers one proportion tested against a known baseline value; say so when quoting its numbers for a two-variant A/B test.
