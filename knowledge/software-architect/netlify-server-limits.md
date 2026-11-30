# Netlify Server limits: long requests, WebSockets and instances

- Source: Limits | Netlify Docs (Netlify Server) — https://docs.netlify.com/build/server/limits/ (accessed 2026-11-30)
- Publisher: Netlify
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for software-architect: "can this run on Netlify?" often hinges on long requests and persistent connections. Netlify Server, an Early Access product, has its own limits that differ from serverless functions, and this page states them.

## Key facts
- Netlify Server is in Early Access, and its memory, CPU and disk depend on the instance size chosen: small, medium or large.
- Netlify Server allows up to 3 running instances at a time on credit-based Pro or Enterprise plans, and 1 running instance on Free or Personal plans.
- Netlify Server request concurrency per instance is 32 for small, 64 for medium and 128 for large; when every instance is full, a new request waits briefly and then gets 429 Too Many Requests.
- On Netlify Server, a Server-Sent Events (SSE) stream or any streamed response counts as one in-progress request until it ends.
- Netlify Server supports WebSocket connections; they do not count toward request concurrency but share a separate per-instance limit of "a couple of hundred" open connections and in-progress requests.
- Netlify Server request duration is capped at 30 minutes, or 2 hours on Pro, Business and Enterprise plans, including streamed responses; WebSocket and SSE connections are closed at the limit, so clients must reconnect.
- Netlify Server must send the response status and headers within 20 seconds, including any cold start, or the request fails with 502 Bad Gateway.
- A Netlify Server instance stops after 5 minutes without requests, and is replaced after 8 hours of lifetime even if busy.
- On Netlify Server shutdown, in-progress requests and background work get up to 90 seconds to finish, and shutdown hooks get up to 115 seconds.
- Netlify Server closes outbound connections (database, API, broker) after 60 seconds with no data in either direction, and TCP keepalive packets do not count as data.
- Netlify Server docs advise setting a connection pool's idle timeout below 60 seconds, or sending a query such as SELECT 1 at least every 60 seconds on a quiet connection.
- Netlify Server reserves port 53 and ports 15000 to 15099; the server should listen on process.env.PORT.
- Requests to paths under /.netlify/server/ never reach a Netlify Server app.

## How to apply it here
- For a small real-time feature such as a multiplayer quiz, Netlify Server's WebSockets may fit if a few hundred connections per instance and 1 to 3 instances are enough; otherwise use a specialist real-time host.
- Because instances restart after 8 hours and stop when idle, keep game or session state in a database or store, not in server memory, and make clients reconnect automatically.
- Treat Early Access limits as subject to change: date them in the ADR and re-check before launch.
