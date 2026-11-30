# Peeking at A/B tests and always valid p-values (mSPRT)

- Source: Always Valid Inference: Continuous Monitoring of A/B Tests (arXiv:1512.04922v3) — https://arxiv.org/html/1512.04922v3 (accessed 2026-11-30)
- Publisher: arXiv (Cornell University); research paper from Stanford University authors
- Licence: arXiv non-exclusive distribution licence (as linked on the abstract page) · Copy in repo: link only

Why this matters for growth-analyst: teams constantly check A/B dashboards and stop when a result "looks significant". This paper quantifies why that breaks ordinary p-values and describes the sequential method (mSPRT) a large commercial platform adopted so tests can be monitored safely.

## Key facts
- Always valid inference paper: ordinary frequentist p-values and confidence intervals in A/B tests become unreliable when users continuously monitor results and choose the sample size based on what they see.
- Continuously monitoring a fixed-horizon A/B test inflates false positives far above the chosen alpha; the paper reports Type I error can easily rise fivefold even with 10,000 samples.
- The always valid inference paper shows an A/A test (treatment identical to control) whose displayed "chance to beat baseline" crosses the 95% threshold under continuous monitoring, producing a Type I error.
- An always valid p-value controls Type I error at any data-dependent stopping time, so the user may stop the first time the p-value falls below alpha without inflating false positives.
- Always valid p-values are built from sequential tests of power one; stopping when the always valid p-value crosses alpha implements that sequential test.
- The mixture sequential probability ratio test (mSPRT) stops the first time a mixture of the likelihood ratio of alternative to null, mixed over possible effect sizes, crosses a threshold.
- For the mSPRT, choosing the mixing distribution within about one order of magnitude of the optimum cost less than a 5% drop in average power and at most a 10% increase in run-length in the paper's simulations.
- Missing the best mSPRT mixing distribution by two orders of magnitude could cost about a 20% drop in power and a 40% increase in run-length.
- The always valid inference paper reports that the mSPRT can match fixed-horizon power with a sublinear sample size, so results often arrive faster than a fixed-horizon test.
- On 10,000 binary experiments sampled from a large commercial A/B platform in early 2015, the mSPRT usually stopped before a fixed-horizon test tuned for 80% average power.
- Beating the mSPRT's run-time with a fixed-horizon test required a very precise prior estimate of the effect; a relative error below 50% would rarely be achievable in practice.
- Always valid p-values can be combined with multiple-testing corrections to control the family-wise error rate (FWER) and false discovery rate (FDR) in sequential A/B tests.
- The paper's two-stream method has been used on a large commercial A/B platform since January 2015, and assumes independent visitors with a fixed allocation ratio.
- The always valid inference paper notes limits: heavily right-tailed data and seasonal correlation between visitors can break its independence assumptions.

## How to apply it here
- If stakeholders will watch results daily, plan a sequential method such as the mSPRT instead of a fixed-horizon test.
- If a fixed-horizon test is used, fix the sample size in advance and make no ship decision before it is reached.
- Keep the allocation ratio fixed for the whole test, as the method assumes.
- Run an A/A test once to check that the analysis pipeline does not produce false wins.
