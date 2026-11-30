# HTTP request methods: safe, idempotent and cacheable

- Source: HTTP request methods - HTTP | MDN — https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods (accessed 2026-11-30)
- Publisher: Mozilla (MDN Web Docs)
- Licence: CC-BY-SA-2.5 (prose; code samples CC0-1.0) · Copy in repo: link only

Why this matters for backend-engineer: choosing the right HTTP method decides whether clients, proxies and retry logic may safely repeat or cache a request; it is the basis of the agent's idempotency and retry rules.

## Key facts
- HTTP request methods (sometimes called HTTP verbs) state the purpose of a request; a method can be safe, idempotent or cacheable.
- HTTP GET requests a representation of a resource, should only retrieve data, and should not carry request content.
- HTTP HEAD asks for the same response as GET but without the response body.
- HTTP POST submits content to a resource and often changes state or causes side effects on the server.
- HTTP PUT replaces all current representations of the target resource with the request content.
- HTTP PATCH applies partial modifications to a resource, and HTTP DELETE deletes the specified resource.
- HTTP OPTIONS describes the communication options for a resource (it is the method of CORS preflights); CONNECT opens a tunnel and TRACE does a loop-back test.
- HTTP QUERY is a newer method that asks the server to process request content in a safe and idempotent way, like GET but with a request body that has defined meaning.
- Safe HTTP methods (do not change server state): GET, QUERY, HEAD, OPTIONS and TRACE.
- Idempotent HTTP methods (repeating gives the same result): all safe methods plus PUT and DELETE; POST, PATCH and CONNECT are not idempotent.
- Cacheable HTTP methods: GET, QUERY and HEAD are cacheable; OPTIONS, TRACE, PUT, DELETE and CONNECT are not.
- HTTP POST and PATCH responses are cacheable only when they explicitly include freshness information and a matching Content-Location header.
- The HTTP method definitions summarised by MDN come from the HTTP Semantics specification (RFC 9110).

## How to apply it here
- Only auto-retry safe or idempotent calls (GET, PUT, DELETE); make a POST retry-safe by requiring an Idempotency-Key.
- Never change data in a GET handler, because crawlers, prefetchers and caches may call it.
- Reply 405 with an Allow header when a function receives a method it does not support.
