# Reading PostgreSQL query plans with EXPLAIN

- Source: PostgreSQL 19 documentation: 14.1. Using EXPLAIN — https://www.postgresql.org/docs/current/using-explain.html (accessed 2026-11-30)
- Publisher: The PostgreSQL Global Development Group
- Licence: PostgreSQL · Copy in repo: link only

Why this matters for data-engineer: fixing slow queries starts with reading the plan. This page explains every number EXPLAIN prints and the traps in EXPLAIN ANALYZE.

## Key facts
- PostgreSQL EXPLAIN prints the query plan as a tree of nodes: scan nodes (Seq Scan, Index Scan, Index Only Scan, Bitmap Heap Scan) at the bottom, with join, sort and aggregate nodes above them.
- PostgreSQL EXPLAIN cost appears as cost=startup..total: startup cost is spent before the first row can be output, total cost assumes the node runs to completion, and a parent's cost includes its children.
- PostgreSQL EXPLAIN rows is the estimated number of rows a node emits (after filtering), not rows scanned; width is the estimated average output row size in bytes.
- PostgreSQL planner cost units are arbitrary and traditionally counted in disk page fetches, with seq_page_cost 1.0 and cpu_tuple_cost 0.01 by default; a Seq Scan costs pages read times seq_page_cost plus rows times cpu_tuple_cost.
- PostgreSQL EXPLAIN ANALYZE actually executes the statement and adds actual time in milliseconds, actual rows and loops for each node; actual time and rows are per-loop averages, so multiply by loops for totals.
- PostgreSQL EXPLAIN ANALYZE runs data changes for real; to test an UPDATE, INSERT, DELETE or MERGE safely, wrap it in BEGIN and ROLLBACK.
- The most important check in PostgreSQL EXPLAIN ANALYZE output is whether estimated row counts are close to the actual row counts; large mismatches point to stale statistics or bad estimates.
- PostgreSQL EXPLAIN ANALYZE turns on BUFFERS output implicitly, showing shared hit, read, dirtied and written counts per node; EXPLAIN (ANALYZE, BUFFERS OFF) disables it.
- PostgreSQL EXPLAIN ANALYZE shows "Rows Removed by Filter" when a scan rejected rows, and a Sort node reports whether it sorted in memory or on disk and how much memory it used.
- PostgreSQL EXPLAIN ANALYZE reports Planning Time (excluding parsing and rewriting) and Execution Time (including triggers, excluding sending rows to the client unless the SERIALIZE option is used).
- PostgreSQL plans do not scale linearly: a table that fits in one disk page almost always gets a sequential scan even when an index exists, so do not judge an index on a tiny test table.
- PostgreSQL enable_* settings such as enable_seqscan = off only discourage a plan type; they do not forbid it, and EXPLAIN marks a node used anyway as Disabled: true.
- PostgreSQL EXPLAIN can output text (default), XML, JSON or YAML; the machine-readable formats suit tooling.

## How to apply it here
- For every hot query, run EXPLAIN (ANALYZE) on realistic data volumes, not on an empty development table.
- When estimated and actual rows differ widely, run ANALYZE on the table before changing indexes.
- Never run EXPLAIN ANALYZE on a write query against a live database outside a BEGIN ... ROLLBACK block.
