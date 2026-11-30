# PostgreSQL index types: which one fits which query

- Source: PostgreSQL 19 documentation: 11.2. Index Types — https://www.postgresql.org/docs/current/indexes-types.html (accessed 2026-11-30)
- Publisher: The PostgreSQL Global Development Group
- Licence: PostgreSQL · Copy in repo: link only

Why this matters for data-engineer: the agent adds an index for every access pattern, and the wrong index type silently goes unused. This page lists the built-in index types and the operators each one can serve.

## Key facts
- PostgreSQL ships six built-in index types: B-tree, Hash, GiST, SP-GiST, GIN and BRIN; CREATE INDEX uses B-tree unless you name another type with USING (for example USING HASH).
- A PostgreSQL B-tree index serves the comparison operators less than, less-or-equal, equal, greater-or-equal and greater than, plus BETWEEN, IN, IS NULL and IS NOT NULL.
- A PostgreSQL B-tree index helps LIKE or regex matches only when the pattern is a constant anchored at the start, such as LIKE 'foo%'; a pattern such as LIKE '%bar' cannot use it.
- PostgreSQL B-tree pattern matching in a non-C locale needs a special operator class (covered in docs section 11.10) before LIKE 'foo%' can use the index.
- A PostgreSQL B-tree index can return rows already in sorted order, which can serve ORDER BY without a separate sort step.
- A PostgreSQL Hash index stores a 32-bit hash code of the value and handles only simple equality (=) comparisons.
- PostgreSQL GiST is an infrastructure rather than one index type; its behaviour depends on the operator class, and it supports nearest-neighbour searches such as ORDER BY location <-> point LIMIT 10.
- PostgreSQL SP-GiST supports non-balanced, disk-based structures such as quadtrees, k-d trees and radix trees (tries), and also supports nearest-neighbour search.
- PostgreSQL GIN indexes are inverted indexes for values with many components, such as arrays; each component gets its own entry, and the array operator class supports contains (@>), contained-by (<@), = and overlap (&&).
- PostgreSQL BRIN (Block Range INdex) stores a summary, such as the minimum and maximum, per range of consecutive table blocks; BRIN works best when column values follow the physical row order, such as an append-only created_at column.
- The PostgreSQL bloom extension adds a bloom-filter index access method (described in docs appendix F.6).

## How to apply it here
- Default to B-tree for keys, foreign keys, timestamps and anything filtered with equality or ranges.
- Use GIN for jsonb containment queries, arrays and full-text search vectors; use BRIN for very large append-only log or event tables ordered by time.
- For case-insensitive or suffix searches, plan an expression index or a trigram operator class instead of expecting a plain B-tree to help.
- After adding an index, confirm the planner uses it with EXPLAIN on the real query.
