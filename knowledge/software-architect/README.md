# Knowledge index: software-architect

Read this index first, then the notes that fit the task. Name the notes you used in your answer.

## Quick reference
- Pick boring, proven technology; write an ADR for every non-default choice.
- State the host: what runs on Netlify and what needs another host.
- Design within function time limits; long work goes to background jobs.

## Notes
- [C4 model: architecture diagrams that stay readable](c4-model-diagrams.md): when sketching system context or container diagrams
- [Architecture Decision Records (the original ADR format)](architecture-decision-records.md): when writing or superseding an ADR in docs/adr/
- [Why Vite: the build tool choice and its trade-offs](why-vite-build-tool.md): when justifying or changing the web build stack
- [arc42: a 12-section template for architecture documentation](arc42-documentation-template.md): Structuring full architecture documentation beyond single ADRs.
- [Choosing an architecture style: N-tier, Web-Queue-Worker, microservices, event-driven](architecture-styles.md): Choosing monolith, Web-Queue-Worker, microservices or event-driven.
- [AWS Well-Architected Framework: pillars, terms and trade-offs](aws-well-architected-pillars.md): Reviewing trade-offs across reliability, cost, security pillars.
- [Netlify Edge Functions limits and feature gaps](netlify-edge-functions-limits.md): Deciding whether logic can run in Netlify Edge Functions.
- [Netlify Server limits: long requests, WebSockets and instances](netlify-server-limits.md): Long requests, WebSockets or real-time apps on Netlify Server.
- [Rendering on the web: static, server-side, client-side and hydration](rendering-on-the-web.md): Choosing static, SSR or client-side rendering and SEO trade-offs.
- [Service level indicators, objectives and agreements (SRE)](sre-service-level-objectives.md): Setting latency or uptime targets as SLIs, SLOs and SLAs.
- [Strangler Fig pattern for large refactors and migrations](strangler-fig-migration.md): Planning a large refactor or incremental migration off old code.
- [Timeouts, retries, backoff and jitter for reliable calls](timeouts-retries-backoff-jitter.md): Designing timeouts, retries and idempotency for external calls.
- [The Twelve-Factor App methodology](twelve-factor-app.md): Config, statelessness, logs and deploy rules for cloud apps.
- [Netlify platform for our apps](../_shared/netlify-platform.md)
- [Claude API (5.5 models) for web features](../_shared/claude-api-5-5.md)
- [Claude Code agents and skills](../_shared/claude-code-agents-skills.md)
- [This website: how to use the experts and where their answers come from](../_shared/this-site-how-answers-work.md): grounded answers, sources, getting started, troubleshooting.
- [This website: privacy note](../_shared/this-site-privacy.md): what stays on the device, what the site stores, the model download.
- [This website: the NLP Lab](../_shared/this-site-nlp-lab.md): what NLTK and spaCy do here and where each runs.
- [This website: the on-device AI models](../_shared/this-site-models.md): Quality and Lite tiers, sizes, licences.

Maintained by the knowledge-curator (source-notes skill). Last reviewed 2026-11-30.
