# Netlify rate limiting rules (code-based and UI-based)

- Source: Rate limiting | Netlify Docs — https://docs.netlify.com/manage/security/secure-access-to-sites/rate-limiting/ (accessed 2026-11-30)
- Publisher: Netlify
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for backend-engineer: contact forms, login gates and functions that call paid APIs (email, AI, payments) must be throttled; Netlify's built-in rate limiting is the cheapest way to do it on this kind of site, but its plan limits and timing must be quoted exactly.

## Key facts
- Netlify rate limiting can either block an over-limit request with HTTP status 429 or rewrite it to another path such as a custom rate-limit page.
- Netlify applies rate limiting after DDoS protection, firewall traffic rules and WAF rules, so only requests that passed those checks are counted.
- Netlify rate limiting enforcement is not immediate: after a client crosses the threshold it can take up to 10 seconds before blocking or rewriting starts.
- Netlify code-based rate limit rules are available on all plans and target by path only; UI-based rules need Enterprise with High-Performance Edge and can target IP ranges, geolocation, cookies and headers.
- Netlify code-based rule counts per project: 2 on Free, Starter and Personal; 5 on Pro and standard Enterprise; 100 on Enterprise with High-Performance Edge.
- Netlify rate limits for a function go in the function file's exported config object as rateLimit with windowLimit, windowSize and aggregateBy, and the config must also define a path.
- Netlify rate limits for functions cannot be defined in netlify.toml, and rate limits cannot be defined in a _redirects file.
- Netlify redirect rules in netlify.toml can carry a [redirects.rate_limit] block (window_limit, window_size, aggregate_by), which can rate-limit a proxied external API path.
- Netlify aggregation "per domain and IP address" limits each visitor separately (default window 60 seconds) and is available to everyone, but it is not an absolute cap across all visitors.
- Netlify aggregation "per domain" alone shares one limit across all visitors and is only for Enterprise with High-Performance Edge.
- Netlify rate limit windowSize has a maximum of 180 seconds according to the edge function example.
- Netlify validates code-based rate limit rules in the deploy's post-processing stage; an invalid rule does not fail the deploy, so the deploy log must be checked.
- Netlify UI rulesets allow up to 100 rules each, and at most 2 rulesets per project (one for published, one for unpublished deploys).

## How to apply it here
- For a contact form or password gate function, add rateLimit with aggregateBy ["ip", "domain"] in the function config and remember the 2-rule budget on the free plan.
- After deploy, read the post-processing section of the deploy log and fire a burst of requests to prove a 429 appears (allowing for the 10-second delay).
- Do not promise a global cap on free plans; per-IP limits do not stop many distributed clients.
