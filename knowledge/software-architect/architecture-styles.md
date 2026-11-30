# Choosing an architecture style: N-tier, Web-Queue-Worker, microservices, event-driven

- Source: Architecture styles - Azure Architecture Center — https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/ (accessed 2026-11-30)
- Publisher: Microsoft
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for software-architect: picking between a simple layered app, a front end plus background worker, or microservices is the first big architecture choice. This page compares the main styles, their constraints and when each fits.

## Key facts
- The Azure Architecture Center defines an architecture style as a family of architectures sharing specific characteristics; a style places constraints on which elements can appear and how they relate, and following those constraints produces the style's benefits.
- The N-tier architecture style divides an application into logical layers (typically presentation, business logic and data access), and each layer only calls layers below it; it suits traditional domains with infrequent updates.
- The N-tier architecture style makes change harder over time, because horizontal layering means one change often touches several layers.
- The Web-Queue-Worker architecture style has a web front end, a message queue and a back-end worker: the front end handles HTTP requests and the worker runs resource-intensive, long-running or batch work received through the asynchronous queue.
- The Web-Queue-Worker architecture style fits relatively simple domains with some resource-intensive tasks, lets the front end and worker scale independently, but both parts can grow into monoliths without care.
- The microservices architecture style splits an application into small autonomous services, each owning one business capability within a bounded context, its own data storage and a well-defined API, deployed and scaled independently.
- Microservices constraints in the Azure guide: each service has a single responsibility, services are independent of each other, and data is private to the owning service and not shared.
- The Azure guide says microservices add significant complexity in service discovery, data consistency and distributed system management, and need mature development and DevOps practices.
- Microservices inter-service communication adds overhead that often causes latency problems or network congestion, according to the Azure guide.
- The event-driven architecture style uses publish-subscribe: producers emit events through channels or brokers to decoupled consumers, suiting IoT and real-time systems; its challenges are guaranteed delivery, event ordering and eventual consistency.
- Asynchronous messaging improves reliability (messages can be retried) and scalability but brings eventual consistency and the possibility of duplicate messages.
- The Azure guide warns that an architecture too simple for its domain can become a "big ball of mud" where dependencies are unmanaged.
- The Azure guide on choosing a style: identify the problem, define the business drivers and non-functional requirements, prioritise them, and focus on why a style is chosen; it also says it is sometimes better to relax a constraint than to chase purity.

## How to apply it here
- Default small products to a single front end plus serverless functions; add a queue and worker (Web-Queue-Worker) only when work outlasts the host's function time limit.
- Do not recommend microservices to a small team or a first version; record the reason in an ADR if someone asks for them.
- Make every queue consumer idempotent, because messaging can deliver duplicates.
