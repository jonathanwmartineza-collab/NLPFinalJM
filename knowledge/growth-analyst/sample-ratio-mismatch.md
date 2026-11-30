# Sample ratio mismatch (SRM): the first check on any A/B test

- Source: Diagnosing Sample Ratio Mismatch in A/B Testing — https://www.microsoft.com/en-us/research/articles/diagnosing-sample-ratio-mismatch-in-a-b-testing/ (accessed 2026-11-30)
- Publisher: Microsoft Research (Experimentation Platform, ExP)
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for growth-analyst: an A/B test whose user counts do not match the planned split can make a bad change look good. This article gives the SRM definition, how often it happens, the test threshold Microsoft uses and how to find the root cause.

## Key facts
- A sample ratio mismatch (SRM) is a statistically significant difference between the ratio of users counted in variants A and B and the ratio configured before the experiment, such as a 50/50 split.
- Microsoft's Experimentation Platform requires every A/B test to pass the SRM test before its effects are analysed or results are revealed.
- An SRM check cannot be done by eyeballing the A-to-B ratio, because the ratio ignores sample size; use a statistical test such as a chi-square test on user counts per variant.
- Microsoft's ExP uses a conservative SRM threshold of p-value below 0.0005 to reduce false positives; real SRMs usually show p-values far below that.
- SRM frequency reported by Microsoft Research: about 6% of Microsoft A/B tests had an SRM, and about 10% of LinkedIn's triggered (zoomed-in) A/B tests used to.
- In an MSN carousel test (12 vs 16 cards), an SRM hid the truth: the more engaging variant confused a bot filter that removed its most engaged users, and fixing it flipped a loss into a win.
- Missing users in an SRM are rarely random; they are often the users most affected by the change, so results with an SRM should not be trusted until the root cause is found.
- SRM root causes occur at four A/B test stages: assignment (bad bucketing, faulty user IDs, carry-over), execution (redirects, variant changes engagement), log processing (bad joins) and analysis (biased segment conditions).
- Experimenters can also cause an SRM by ramping variants up unevenly or by letting users self-assign into a variant.
- A first SRM diagnostic is to break results down by segment, because an SRM is often localised, for example to one browser where a variant changed load time and telemetry.
- For a triggered A/B analysis, if the untriggered population has no SRM but the triggered one does, the trigger condition or its missing counterfactual logging in control is the likely cause.
- A very low SRM p-value signals a severe root cause, more users than expected in the new variant often signals higher engagement or better performance, and many SRMs at once suggest a data pipeline issue.

## How to apply it here
- Add an SRM chi-square check on per-variant user counts as the first step of every experiment readout, before any metric.
- Log assignment for every variant, including control, so a triggered analysis can always be compared with the untriggered one.
- Ramp all variants together and never let users choose their own variant.
- When an SRM appears, report it and the segment breakdown instead of the treatment effect.
