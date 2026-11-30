# Knowledge index: data-engineer

Read this index first, then the notes that fit the task. Name the notes you used in your answer.

## Quick reference
- Model for the queries you need; plan migrations from day one.
- Netlify Blobs for small JSON and counters; Postgres for relational data.
- Minimise personal data; define retention.

## Notes
- [Netlify Blobs: stores, keys, consistency and limits](netlify-blobs.md): getStore vs getDeployStore, strong reads, conditional writes, key and size limits. Read before putting any data in Blobs.
- [PostgreSQL 19 constraints and safe index builds](postgres-constraints-and-indexes.md): CHECK, NOT NULL, UNIQUE, foreign keys and ON DELETE, CREATE INDEX CONCURRENTLY. Read when designing tables or writing migrations.
- [Supabase Row Level Security for data models](supabase-row-level-security.md): enabling RLS, one policy per operation, roles, keys, policy performance. Read before exposing any Supabase table.
- [Browser storage quotas and eviction (IndexedDB, Cache API, OPFS)](browser-storage-quotas-eviction.md): Offline data in IndexedDB, localStorage limits and eviction.
- [Changing live PostgreSQL tables safely with ALTER TABLE](postgres-alter-table-safe-changes.md): Adding or changing columns and constraints on a live table.
- [PostgreSQL date and time types: timestamptz, intervals and time zones](postgres-date-time-types.md): Storing timestamps, time zones, dates and durations correctly.
- [Reading PostgreSQL query plans with EXPLAIN](postgres-explain-query-plans.md): Diagnosing a slow query or reading EXPLAIN ANALYZE output.
- [PostgreSQL index types: which one fits which query](postgres-index-types.md): Choosing B-tree, GIN, GiST, BRIN or hash indexes for a query.
- [Idempotent writes with PostgreSQL INSERT ... ON CONFLICT](postgres-insert-on-conflict-upsert.md): Idempotent imports, upserts and get-or-create writes.
- [PostgreSQL json and jsonb: storage, operators and indexes](postgres-jsonb.md): Storing flexible JSON data, jsonb operators and GIN indexes.
- [Logical backups and restores with pg_dump](postgres-pg-dump-backups.md): Backing up or restoring a Postgres database before risky changes.
- [PostgreSQL transaction isolation levels and retries](postgres-transaction-isolation.md): Concurrency, double-booking, isolation levels or serialization retries.
- [Supabase CLI database migrations: local to production](supabase-cli-migrations.md): Creating, testing and deploying Supabase schema migrations.
- [Netlify platform for our apps](../_shared/netlify-platform.md)
- [Privacy basics (general information, not legal advice)](../_shared/privacy-basics.md)
- [This website: how to use the experts and where their answers come from](../_shared/this-site-how-answers-work.md): grounded answers, sources, getting started, troubleshooting.
- [This website: privacy note](../_shared/this-site-privacy.md): what stays on the device, what the site stores, the model download.
- [This website: the NLP Lab](../_shared/this-site-nlp-lab.md): what NLTK and spaCy do here and where each runs.
- [This website: the on-device AI models](../_shared/this-site-models.md): Quality and Lite tiers, sizes, licences.

Maintained by the knowledge-curator (source-notes skill). Last reviewed 2026-11-30.
