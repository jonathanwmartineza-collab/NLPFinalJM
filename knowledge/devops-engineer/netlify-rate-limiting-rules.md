# Netlify rate limiting: rule types, plan limits and field names

- Source: Rate limiting — https://docs.netlify.com/manage/security/secure-access-to-sites/rate-limiting/ (accessed 2026-11-30)
- Publisher: Netlify
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for devops-engineer: any chat feature that calls a paid AI provider through a Netlify Function needs a rate limit so one visitor cannot burn the team's credits; this page gives the exact fields and per-plan rule counts.

## Key facts
- Netlify rate limiting can either block an over-limit request with HTTP status 429 or rewrite it to another path, such as a custom rate-limit page.
- Netlify rate limiting runs after DDoS protection, firewall traffic rules and WAF rules, so only requests that pass those checks are counted.
- Netlify rate limiting is not instant: after a client crosses the threshold, up to 10 seconds can pass before blocking or rewriting starts, so some over-limit requests still get through.
- Netlify code-based rate-limit rules per project: 2 on Free, Starter and Personal; 5 on Pro and Enterprise; 100 on Enterprise with High-Performance Edge.
- Netlify UI-based rate-limit rules, with targeting by IP range, geolocation, cookie or header and AND/OR logic, are available only on Enterprise with High-Performance Edge.
- Netlify aggregation per domain and IP address (aggregateBy ["ip", "domain"]) is available to everyone and limits each visitor separately; a shared per-domain limit across all visitors is Enterprise with High-Performance Edge only.
- For Netlify Functions and Edge Functions, a rate limit is set in the exported config object with a path plus rateLimit fields windowLimit, windowSize, aggregateBy, and optionally action "rewrite" with a to path; it cannot be set in netlify.toml for functions.
- The Netlify rateLimit windowSize is in seconds with a maximum of 180, and the default window is 60 seconds.
- Netlify redirect rate limits go in netlify.toml under [redirects.rate_limit] with window_limit, window_size, aggregate_by, action (default "rate_limit") and to; rate limits cannot be written in a _redirects file.
- Netlify validates code-based rate-limit rules in the post-processing stage at the end of each deploy and lists valid rules in the deploy log.
- An invalid Netlify rate-limit rule does not fail the deploy, and some syntax errors produce no message at all, so the deploy log must be checked for the rule.
- When code-based and UI-based Netlify rate-limit rules coexist in one project, the code-based rules take precedence.
- Netlify recommends rate limiting any function that calls AI Gateway, to stop single clients driving up inference costs or exhausting the team's AI Gateway limit.

## How to apply it here
- On a Free plan, spend the 2 code-based rules on the costliest endpoints (for example the chat function), keyed per IP and domain.
- After deploying a rule, open the deploy log's post-processing section and confirm the rule is listed; absence means it is not active.
- A site whose AI runs entirely in the visitor's browser has no server endpoint to protect and needs no rate-limit rule.
