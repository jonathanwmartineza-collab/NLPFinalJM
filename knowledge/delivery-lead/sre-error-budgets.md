# Embracing risk: availability targets and error budgets

- Source: Site Reliability Engineering, Chapter 3 - Embracing Risk — https://sre.google/sre-book/embracing-risk/ (accessed 2026-11-30)
- Publisher: Google (book published by O'Reilly Media)
- Licence: CC BY-NC-ND 4.0 · Copy in repo: link only

Why this matters for delivery-lead: change control and release pacing need a shared, numeric rule for when to ship faster and when to slow down; the error budget is that rule.

## Key facts
- The SRE book argues that 100% reliability is the wrong target: past a point, extra reliability slows features, raises cost and goes unnoticed by users.
- The SRE book says the cost of reliability rises nonlinearly, and includes both direct costs (redundant capacity) and the opportunity cost of engineers not building features.
- In the SRE book an availability target is both a floor and a ceiling: a 99.99% target should be met but not significantly exceeded.
- Time-based availability at 99.99% over a year allows about 52.56 minutes of downtime, according to the SRE book.
- Aggregate (request-based) availability is the share of successful requests over a window; a service with 2.5 million requests a day and a 99.99% target may fail up to 250 requests that day.
- The SRE book says teams usually set availability targets quarterly and monitor weekly or daily to catch deviations early.
- The SRE book says typical ISP background error rates are between 0.01% and 1%, so errors below that level are hard for users to notice.
- An SRE error budget is the gap between the SLO set by product management and the actual performance measured by monitoring, which acts as a neutral third party.
- SRE error budget example: a 99.999% SLO allows 0.001% failures, so a problem causing 0.0002% failures uses 20% of the quarter's budget.
- Under the SRE error budget rule, releases proceed while budget remains, and slow or halt when the budget is spent, with effort moving to testing and resilience.
- The SRE book says error budgets align product and reliability teams, make release-rate decisions easier and reduce arguments about outages.
- The SRE book says an error budget only works if the reliability side has the authority to stop launches.
- The SRE book's cost example: moving a service earning 1 million dollars from 99.9% to 99.99% availability is worth about 900 dollars, so the work pays only if it costs less.

## How to apply it here
- Agree a simple budget per release window, for example "at most one rolled-back production deploy per month"; when it is spent, the next milestone is hardening, not features.
- Put the budget rule in the plan before work starts, so slowing releases is a pre-agreed rule rather than a negotiation.
