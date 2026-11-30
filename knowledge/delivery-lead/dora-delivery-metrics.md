# DORA software delivery performance metrics

- Source: DORA's software delivery performance metrics — https://dora.dev/guides/dora-metrics/ (accessed 2026-11-30)
- Publisher: DORA (a Google Cloud program)
- Licence: CC BY 4.0 · Copy in repo: link only

Why this matters for delivery-lead: honest status needs a few outcome measures that cannot be argued away; DORA's five metrics are the research-backed set for how fast and how safely a team ships.

## Key facts
- DORA now defines five software delivery performance metrics, grown from an original set of four keys; the page was last updated 5 January 2026.
- DORA groups its metrics into throughput (how many changes move through the system over time) and instability (how well deployments go).
- DORA change lead time is the time from a change being committed to version control until it is deployed to production.
- DORA deployment frequency is the number of deployments over a period, or the time between deployments.
- DORA failed deployment recovery time is how long it takes to recover from a deployment that fails and needs immediate intervention; it replaced the older MTTR metric.
- DORA change fail rate is the share of deployments that need immediate intervention, often a rollback or a hotfix.
- DORA deployment rework rate is the share of deployments that are unplanned and result from a production incident.
- DORA research says speed and stability are not trade-offs: for most teams the metrics move together, and top performers do well on all five.
- DORA advises measuring one application or service at a time, because blending metrics across teams or organizations can mislead.
- DORA's improvement cycle: baseline with the DORA Quick Check, discuss friction, commit the team to the biggest constraint, plan, do the work, check progress, repeat.
- DORA names reducing batch size as a common improvement, because smaller changes move through delivery more easily and are easier to recover from.
- DORA warns against setting the metrics as goals (Goodhart's law), relying on one metric, comparing very different applications, and teams competing with each other.
- The DORA metrics page gives no numeric benchmarks or performance tiers.

## How to apply it here
- Track deployment frequency, change fail rate and failed deployment recovery time per site in the status report; they need only the deploy log.
- Use the numbers to find the next constraint, never as a target to hit, and never to rank one team against another.
