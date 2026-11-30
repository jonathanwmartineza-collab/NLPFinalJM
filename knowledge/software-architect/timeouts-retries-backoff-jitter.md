# Timeouts, retries, backoff and jitter for reliable calls

- Source: Timeouts, retries, and backoff with jitter (Amazon Builders' Library) — https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter (accessed 2026-11-30)
- Publisher: Amazon Web Services (AWS Builder Center, Builders' Library article, 2019)
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for software-architect: the architect must say what happens when each dependency is slow or down. This article gives concrete rules for timeouts, retry limits, backoff, jitter and idempotency that prevent a small failure from becoming an outage.

## Key facts
- The Builders' Library article says to set a timeout on every remote call, including calls between processes on the same machine, and to set both a connection timeout and a request timeout.
- Choosing a timeout per the Builders' Library: pick an acceptable false-timeout rate such as 0.1% and use the downstream service's matching latency percentile, such as p99.9.
- Timeouts that are too long tie up memory, threads, connections and ports; timeouts that are too short trigger retries that add load and can cascade into an outage.
- Timeout pitfalls in the Builders' Library: add worst-case network latency for callers on the internet, add padding when p99.9 is close to p50, and check that the timeout covers DNS lookups and TLS handshakes.
- The Builders' Library describes a roughly 20 ms timeout that failed after deployments because it included setting up a new secure connection; the better fix was opening connections at process startup before taking traffic.
- The Builders' Library calls retries "selfish": a retry spends more server capacity to improve one caller's chance of success, and under overload retries make recovery slower.
- Retry amplification: in a five-layer call stack where each layer retries three times, load on the bottom database can reach 243 times (3 to the power 5), so retry at a single point in the stack.
- Exponential backoff increases the wait after each failed attempt and is usually capped; jitter adds randomness so clients that failed together do not retry at the same moment.
- A retry token bucket lets calls retry freely while tokens remain and then only at a fixed rate; AWS added this retry throttling to its SDK in 2016.
- The Builders' Library warns that circuit breakers add modal behaviour that is hard to test and can lengthen recovery time.
- APIs with side effects are only safe to retry when idempotent; the Builders' Library example is EC2 RunInstances, which accepts an idempotency token so a retried create happens once.
- Per the Builders' Library, HTTP client errors (4xx) generally should not be retried with the same request, while server errors (5xx) may succeed on a later try.
- The Builders' Library recommends jittering scheduled and periodic jobs too, using a fixed per-host offset rather than a new random time each run, because aligned jobs cause spikes at the start of each minute or day.

## How to apply it here
- In every design, list each external call (AI API, database, payment provider) with its timeout, retry count and backoff, and keep the total under the host's function time limit.
- Let only one layer retry: usually the client calling the serverless function, not every hop.
- Require an idempotency key on any create or payment endpoint that clients may retry.
