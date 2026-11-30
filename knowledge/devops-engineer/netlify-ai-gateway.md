# Netlify AI Gateway: activation, variables, billing and limits

- Source: AI Gateway Overview — https://docs.netlify.com/build/ai-gateway/overview/ (accessed 2026-11-30)
- Publisher: Netlify
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for devops-engineer: visitors ask how to add a server-side chat feature on Netlify without handling provider keys; AI Gateway is Netlify's answer, and its credit cost and limits decide whether it fits a free plan.

## Key facts
- Netlify AI Gateway calls an AI provider on the site's behalf and bills the Netlify account in credits, so the team needs no provider account, provider balance or copied API key.
- Netlify AI Gateway is available on credit-based plans only (Free, Personal and Pro); Enterprise customers contact their account manager.
- Netlify AI Gateway activates only after a project has at least one production deploy, so a brand-new project must deploy to production once first.
- Netlify AI Gateway injects provider variables such as ANTHROPIC_API_KEY with ANTHROPIC_BASE_URL and OPENAI_API_KEY with OPENAI_BASE_URL into Functions, Edge Functions and the Preview Server, but only when the team has not set those variables itself.
- Netlify AI Gateway always injects NETLIFY_AI_GATEWAY_KEY and NETLIFY_AI_GATEWAY_URL, which never collide with other variables and can be used to call the gateway explicitly.
- Netlify never overrides an API key or base URL that the team sets for a provider at project or team level; setting your own key is also one way to switch the gateway off for that provider.
- Netlify AI Gateway bills token usage by converting provider costs to US dollars and then to credits at 180 credits per 1 US dollar of AI usage.
- Netlify AI Gateway rate limits per minute, shared across all of a team's projects, are 90 credits on Free, 450 on Personal, 1,800 on Pro and 9,000 on Enterprise.
- Netlify AI Gateway limits input context to 200k tokens, supports only the default 5-minute ephemeral prompt cache for Claude, and does not support batch inference.
- Netlify AI Gateway does not pass through request headers, so provider experimental features enabled by headers cannot be used through it.
- Netlify AI Gateway does not store prompts or model outputs, according to the page.
- Netlify AI Gateway works locally through the Netlify CLI (netlify dev), and Vite projects can use the Netlify Vite plugin instead; the production-deploy requirement still applies.
- Netlify AI Gateway can be turned off entirely by disabling Netlify AI Features for the team.

## How to apply it here
- Use AI Gateway only from server code (a Netlify Function or Edge Function); the gateway variables are not available to static client code, and must never be exposed to the browser.
- Pair any AI Gateway function with a code-based rate limit, because the Free plan's shared 90-credits-per-minute limit and monthly credit pool are easy to exhaust.
- A site whose model runs in the visitor's browser (for example through WebLLM) does not use AI Gateway and spends no AI credits per answer.
