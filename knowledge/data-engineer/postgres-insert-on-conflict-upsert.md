# Idempotent writes with PostgreSQL INSERT ... ON CONFLICT

- Source: PostgreSQL 19 documentation: INSERT — https://www.postgresql.org/docs/current/sql-insert.html (accessed 2026-11-30)
- Publisher: The PostgreSQL Global Development Group
- Licence: PostgreSQL · Copy in repo: link only

Why this matters for data-engineer: pipelines and imports must be safe to re-run, and the agent's rule is to upsert on a natural key. This page defines exactly how ON CONFLICT and RETURNING behave.

## Key facts
- PostgreSQL INSERT ... ON CONFLICT DO UPDATE (known as UPSERT) guarantees that each proposed row is either inserted or updated, barring an unrelated error, even under high concurrency.
- PostgreSQL ON CONFLICT DO NOTHING skips conflicting rows; its conflict target is optional, while DO UPDATE and DO SELECT require a conflict target.
- PostgreSQL ON CONFLICT infers its arbiter from the listed columns or expressions: every unique index containing exactly those columns is used, and an error is raised if none can be inferred.
- PostgreSQL ON CONFLICT with a WHERE index_predicate can infer a partial unique index, for example ON CONFLICT (did) WHERE is_active DO NOTHING.
- The PostgreSQL docs prefer column inference over ON CONFLICT ON CONSTRAINT name, because inference keeps working when an index is replaced by an equivalent one built with CREATE UNIQUE INDEX CONCURRENTLY.
- In PostgreSQL ON CONFLICT DO UPDATE, the proposed row is available as the special table excluded (for example SET dname = EXCLUDED.dname), and the existing row is referenced by the table name or alias.
- A PostgreSQL ON CONFLICT DO UPDATE ... WHERE condition locks every conflicting row but updates only rows that match the condition.
- A PostgreSQL ON CONFLICT DO UPDATE command may not affect the same existing row twice; duplicate keys inside one batch raise a cardinality violation error, so deduplicate input before upserting.
- PostgreSQL 19 adds ON CONFLICT DO SELECT, an atomic insert-or-return-existing ("get or create") action that requires a RETURNING clause and can lock the row with FOR UPDATE.
- PostgreSQL ON CONFLICT DO UPDATE and DO SELECT cannot use exclusion constraints as arbiters; only NOT DEFERRABLE unique constraints and unique indexes work.
- PostgreSQL INSERT ... RETURNING returns only rows actually inserted, updated or selected, and in PostgreSQL 19 can return both OLD and NEW values (old values are NULL for a plain insert).
- PostgreSQL identity columns declared GENERATED ALWAYS reject explicit values unless the INSERT says OVERRIDING SYSTEM VALUE; OVERRIDING USER VALUE ignores supplied values and uses the sequence.
- PostgreSQL ON CONFLICT DO UPDATE needs UPDATE privilege on the target columns in addition to INSERT privilege.
- The PostgreSQL INSERT command tag is INSERT oid count, where oid is always 0 and count is the rows inserted, updated or selected.

## How to apply it here
- Give every imported entity a natural key with a unique index, then load with INSERT ... ON CONFLICT (key) DO UPDATE so re-runs do not duplicate rows.
- Deduplicate each batch on the conflict key first to avoid the cardinality violation error.
- Use RETURNING to count inserted versus updated rows for the pipeline's run report.
