# Netlify Edge Functions limits and feature gaps

- Source: Edge Functions limits | Netlify Docs — https://docs.netlify.com/build/edge-functions/limits/ (accessed 2026-11-30; page last updated 2026-09-25)
- Publisher: Netlify
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for software-architect: edge functions are tempting for personalisation, redirects and auth checks, but their CPU budget is tiny and several Netlify features do not apply to them. The architect needs these limits before placing logic at the edge.

## Key facts
- Netlify Edge Functions allow 50 ms of CPU execution time per request; the budget counts time running scripts and excludes time spent waiting for network responses.
- Netlify Edge Functions have a response header timeout of 40 seconds.
- Netlify Edge Functions have a code size limit of 20 MB after compression for the edge function bundle.
- Netlify Edge Functions get 512 MB of memory per set of deployed edge functions.
- Netlify Edge Functions monthly invocation allowances vary by team plan, and cached responses from edge functions configured for caching do not count as invocations.
- Netlify Edge Functions do not run on sites with Split Testing enabled.
- Netlify Custom Headers, including basic authentication headers set in Netlify configuration, do not apply to responses from Netlify Edge Functions.
- Netlify prerendering does not apply to paths served by a Netlify Edge Function.
- Netlify Edge Functions can only rewrite to same-site URLs; to get content from another site they must call it with the fetch Web API.
- A Netlify Edge Function configured for caching always shadows a static file at the same path, so a caching function on /* would serve /cat.png instead of the file.
- Netlify Edge Functions have no local caching during local testing, and cache-control headers are ignored there.
- Netlify Edge Functions are not part of Netlify's HIPAA-compliant hosting offering.
- Netlify warns that several framework plugins generating edge functions in one build can collide unexpectedly.

## How to apply it here
- Use edge functions only for light per-request work such as geolocation redirects, header changes or cheap auth checks; put AI calls, database work and heavy parsing in serverless functions or another host.
- If the site relies on Netlify custom headers (for example security headers) or basic auth, set those headers inside the edge function as well, because the configured ones are not applied.
- Avoid edge functions in projects that need HIPAA-compliant hosting.
