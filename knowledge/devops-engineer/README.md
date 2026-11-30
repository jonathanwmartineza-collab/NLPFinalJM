# Knowledge index: devops-engineer

Read this index first, then the notes that fit the task. Name the notes you used in your answer.

## Quick reference
- Read the deploy log first; check rate-limit rules were accepted.
- Env var changes apply on the next deploy.
- 15 credits per production deploy on credit plans: batch pushes.
- NLP final: set PYTHON_VERSION 3.13 and the Python-then-Vite build command in netlify.toml, add jsDelivr to the CSP, add nlp and requirements.txt to the ignore-build paths.

## Notes
- [netlify.toml and the ignore-build command](netlify-toml-and-ignore-builds.md): editing netlify.toml or working out why a push did or did not build
- [Netlify credits, and how to avoid spending them on deploys](netlify-credits-and-skipping-deploys.md): planning production deploys against the credit budget, skipping or rolling back
- [Netlify environment variables: scopes, deploy contexts and limits](netlify-environment-variables-scopes-and-contexts.md): Setting env vars or secrets, scopes, deploy contexts, why a variable is missing.
- [Netlify custom headers: syntax, matching and what they cannot do](netlify-custom-headers-rules.md): Adding security or cache headers, or headers missing on function responses.
- [Netlify redirect options: status codes, splats, placeholders and shadowing](netlify-redirect-options.md): Writing redirects or rewrites, SPA fallback, shadowing, loops, 404 pages.
- [Netlify rate limiting: rule types, plan limits and field names](netlify-rate-limiting-rules.md): Protecting a function or AI endpoint with rate limits; per-plan rule counts.
- [Netlify AI Gateway: activation, variables, billing and limits](netlify-ai-gateway.md): Server-side AI on Netlify without keys: AI Gateway cost, limits, variables.
- [Netlify CDN caching: defaults, cache headers and invalidation](netlify-cdn-caching-and-invalidation.md): Stale content, cache headers, caching function responses, cache purge.
- [Netlify error reference: failed builds, stuck deploys and page-not-found](netlify-error-reference-deploys.md): A deploy failed or is stuck, or the live site shows Page not found.
- [Netlify secret scanning and smart detection](netlify-secret-scanning.md): A build failed because a secret was detected; safelisting false positives.
- [Netlify Functions configuration: limits, paths, regions and runtime](netlify-functions-configuration-limits.md): Function timeouts, payload limits, paths, regions, Node runtime.
- [Content-Security-Policy header: directives, fallbacks and keywords](content-security-policy-header.md): Writing or debugging a CSP header: blocked scripts, wasm, workers, fetches.
- [Netlify platform for our apps](../_shared/netlify-platform.md)
- [Testing and evidence](../_shared/testing-and-evidence.md)
- [NLP final architecture](../_shared/nlp-final-architecture.md)
- [This website: how to use the experts and where their answers come from](../_shared/this-site-how-answers-work.md): grounded answers, sources, getting started, troubleshooting.
- [This website: privacy note](../_shared/this-site-privacy.md): what stays on the device, what the site stores, the model download.
- [This website: the NLP Lab](../_shared/this-site-nlp-lab.md): what NLTK and spaCy do here and where each runs.
- [This website: the on-device AI models](../_shared/this-site-models.md): Quality and Lite tiers, sizes, licences.

Maintained by the knowledge-curator (source-notes skill). Last reviewed 2026-11-30.
