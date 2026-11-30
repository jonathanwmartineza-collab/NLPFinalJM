# Service level indicators, objectives and agreements (SRE)

- Source: Site Reliability Engineering, Chapter 4: Service Level Objectives — https://sre.google/sre-book/service-level-objectives?hl=id (accessed 2026-11-30; English text)
- Publisher: Google (official free online edition of the SRE book)
- Licence: unconfirmed · Copy in repo: link only

Why this matters for software-architect: the architect lists non-functional requirements with numbers such as p95 latency and uptime. This chapter defines how to express those as SLIs and SLOs that can actually be measured.

## Key facts
- In SRE terms, an SLI (service level indicator) is a carefully defined quantitative measure of service level, such as request latency, error rate, throughput or availability, usually aggregated over a time window.
- In SRE terms, an SLO (service level objective) is a target value or range for an SLI, for example 99% of Get requests complete in under 100 ms, averaged over 1 minute.
- In SRE terms, an SLA (service level agreement) is a contract with users that carries consequences such as a rebate or penalty; if missing the target has no explicit consequence, it is an SLO, not an SLA.
- SRE availability is often measured as the fraction of well-formed requests that succeed; 99% is "two nines", 99.999% is "five nines", and 100% availability is called impossible.
- The SRE book warns that averages hide tail latency: in its example a typical request takes about 50 ms while 5% of requests are 20 times slower, which average-only monitoring does not show.
- The SRE book recommends percentiles: the 99th or 99.9th percentile shows a plausible worst case and the 50th percentile (median) shows the typical case.
- The SRE book notes users usually prefer a slightly slower system over one with high variance in response time.
- SRE advice on choosing SLO targets: do not set targets from current performance, keep SLIs simple, avoid absolutes such as "always available", and keep as few SLOs as possible.
- SRE advice: start with a loose SLO and tighten it later, because relaxing a target that proved unattainable is worse.
- An SRE error budget is an allowed rate of SLO misses tracked daily or weekly; the gap between actual misses and the error budget informs release decisions.
- The SRE book recommends keeping the internal SLO tighter than the SLO advertised to users, as a safety margin.
- The SRE book warns against overachieving an SLO, because users come to depend on actual performance; Google deliberately caused planned outages of its Chubby lock service when it ran too long without failure.
- SRE typical SLIs by system type: user-facing serving systems track availability, latency and throughput; storage tracks latency, availability and durability; data pipelines track throughput and end-to-end latency.
- SRE SLIs should be defined with standard templates covering aggregation interval, aggregation region, measurement frequency, which requests count, where data is measured and what latency means (for example time to last byte).

## How to apply it here
- Write each non-functional requirement as an SLO with a percentile, a threshold and a window, for example p95 page API latency under 300 ms over 28 days.
- Pick availability targets the chosen host can support, and keep a stricter internal target than anything promised to users.
- Measure on the client too, because server metrics miss slow JavaScript and network problems.
