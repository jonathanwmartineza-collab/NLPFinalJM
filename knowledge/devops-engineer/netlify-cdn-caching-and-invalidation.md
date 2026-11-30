# Netlify CDN caching: defaults, cache headers and invalidation

- Source: Caching overview — https://docs.netlify.com/build/caching/caching-overview/ (accessed 2026-11-30)
- Publisher: Netlify
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for devops-engineer: questions like "why do visitors still see the old version" or "should I cache my function's answer" depend on Netlify's default cache headers, atomic-deploy invalidation and the CDN-specific cache headers described here.

## Key facts
- Netlify caches static assets on its global edge nodes and automatically invalidates them when a deploy changes their content; static assets are treated as fresh for up to one year, and shorter max-age values in headers are ignored.
- Netlify's default headers for static assets are Netlify-CDN-Cache-Control "public, s-maxage=31536000, must-revalidate" and Cache-Control "public, max-age=0, must-revalidate", so browsers revalidate while the CDN holds the file.
- Netlify does not cache responses from Netlify Functions, Edge Functions, Netlify Server or proxies by default; they are cached only when the response sets cache control headers.
- Netlify warns that using basic authentication on any page disables caching for the entire website.
- Netlify cache header precedence, most specific first: Netlify-CDN-Cache-Control (Netlify only), then CDN-Cache-Control (all supporting CDNs), then Cache-Control (any CDN or browser).
- On Netlify, s-maxage sets the shared-cache lifetime in seconds and overrides max-age; private keeps a response out of Netlify's shared cache but allows the browser cache; no-store disables caching.
- Netlify stale-while-revalidate example: max-age=60 with stale-while-revalidate=120 serves fresh for 60 seconds, then serves stale content while revalidating for 120 more seconds, and after 180 seconds waits for a new response.
- The Netlify durable cache directive works only for Netlify Function responses, not Edge Functions, and shares a cached response across edge nodes to cut function invocations.
- Netlify atomic deploys invalidate the cache for their deploy context by default, overriding cache control headers so stale content is never served after a deploy.
- The Netlify-Cache-ID header opts an object out of per-deploy invalidation so it persists across deploys; Netlify warns not to opt out sensitive content.
- Netlify-Vary adds query parameters, headers, languages, countries or named cookies to the cache key, for example "Netlify-Vary: query=item_id|page".
- Netlify on-demand purge uses the purgeCache helper from @netlify/cache or the purge API with a personal access token, by whole site or by cache tag set in Netlify-Cache-Tag or Cache-Tag headers.
- Netlify allows each cache tag or site to be purged twice every 5 seconds; exceeding that returns HTTP 429.
- Netlify sets a Cache-Status header (RFC 9211) on every response, where "Netlify Edge"; hit means a cached response and fwd=miss means it was not in cache.

## How to apply it here
- For a static Vite site, rely on atomic-deploy invalidation; hashed files in an assets folder can additionally carry a long immutable Cache-Control header.
- When a visitor reports an old version, check the Cache-Status header and the deployed commit before suspecting the CDN; a new deploy invalidates the edge cache by itself.
- Large static files such as model or data files are cached like any other static asset and are refreshed only when a deploy changes them.
