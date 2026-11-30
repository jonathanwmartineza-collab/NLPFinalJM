# Strangler Fig pattern for large refactors and migrations

- Source: Strangler Fig pattern - Azure Architecture Center — https://learn.microsoft.com/en-us/azure/architecture/patterns/strangler-fig (accessed 2026-11-30)
- Publisher: Microsoft
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for software-architect: planning a large refactor is one of the architect's core jobs, and a big-bang rewrite is the riskiest option. The Strangler Fig pattern gives a phased, reversible way to replace an old system piece by piece.

## Key facts
- The Strangler Fig pattern migrates a legacy system incrementally by replacing specific pieces of functionality with new services until the old system can be decommissioned, while users keep the same interface.
- In the Strangler Fig pattern a facade (proxy) sits between clients, the legacy system and the new system, and routes each request to either the legacy application or the new services.
- Strangler Fig phase 1 introduces the facade, which at first routes most requests to the legacy system.
- Strangler Fig phase 2 shifts requests to the new system one piece of functionality at a time, in iterations that keep the whole system working.
- Strangler Fig phase 3 decommissions the legacy system once nothing depends on it, and phase 4 removes the facade so clients talk directly to the new system.
- The Strangler Fig facade must keep pace with the migration and must not become a single point of failure or a performance bottleneck.
- During a Strangler Fig migration both systems coexist and may call each other; the guide recommends an Anti-corruption Layer to translate between them so legacy semantics do not leak into the new design.
- Strangler Fig migrations must plan for shared resources such as databases, because both systems may need to access them at the same time.
- Use the Strangler Fig pattern when gradually migrating a back end where replacing large parts at once would be risky and the old system can keep running for an extended period.
- The Strangler Fig pattern may not suit cases where requests to the back end cannot be intercepted, the system is small enough to replace outright, or the old system must be shut down quickly.
- For a shared monolithic database, the Strangler Fig guide extracts one domain at a time: copy its tables with ETL, keep them in sync with change data capture (CDC), validate consistency, then cut over so the new domain database becomes the system of record.
- In a Strangler Fig database migration, rollback stays cheap until the domain's old tables and sync processes are removed from the monolith, so that removal should be a deliberate final step after validation.
- Microsoft ties the Strangler Fig pattern to Well-Architected reliability (smaller transitions lower risk), cost optimisation (do high-return replacements first) and operational excellence (safe incremental deployment).

## How to apply it here
- For a large front-end refactor, route one page or feature at a time to the new code behind a flag or redirect rule instead of rewriting everything at once.
- Write an ADR for the migration listing the phases, the facade, the rollback point for each phase and the date the old path is removed.
- Design new modules with clear boundaries so they can be replaced the same way later.
