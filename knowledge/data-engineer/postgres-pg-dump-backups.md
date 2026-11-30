# Logical backups and restores with pg_dump

- Source: PostgreSQL 19 documentation: 25.1. SQL Dump — https://www.postgresql.org/docs/current/backup-dump.html (accessed 2026-11-30)
- Publisher: The PostgreSQL Global Development Group
- Licence: PostgreSQL · Copy in repo: link only

Why this matters for data-engineer: "snapshot or back up before destructive steps" needs a concrete method. This page explains how pg_dump backups behave and how to restore them without leaving a half-restored database.

## Key facts
- PostgreSQL pg_dump writes a file of SQL commands that recreates one database as it was when the dump started; it is an ordinary client program, so it can run from any machine with database access.
- PostgreSQL pg_dump produces an internally consistent snapshot and does not block normal reads and writes, but operations needing an exclusive lock, such as most ALTER TABLE forms, can be blocked while it runs.
- PostgreSQL pg_dump needs read access to every table it dumps, so a whole-database dump almost always needs a superuser; -n schema or -t table dumps only part of the database.
- PostgreSQL pg_dump output can generally be reloaded into newer PostgreSQL versions, and pg_dump is the method to use when moving to a machine with a different architecture; file-level backups are version-specific.
- PostgreSQL pg_dump does not dump roles or tablespaces, because they are cluster-wide; pg_dumpall saves every database plus roles and tablespaces, and pg_dumpall --globals-only saves only the cluster-wide parts.
- A PostgreSQL plain-text dump is restored with psql into a database you create first, ideally with createdb -T template0, and object owners and roles must already exist or ownership and grants are lost.
- PostgreSQL psql continues after SQL errors by default; restore with --set ON_ERROR_STOP=on to stop at the first error (psql exits with status 3).
- PostgreSQL psql -1 (--single-transaction) restores a dump in one transaction, so it either fully completes or fully rolls back; without it or ON_ERROR_STOP an error leaves a partly restored database.
- PostgreSQL pg_dump custom format (-Fc) is compressed and lets pg_restore restore selected tables; pg_restore -j restores custom or directory archives in parallel.
- PostgreSQL pg_dump parallel dumping (-j num) works only with the directory format (-F d -f dir).
- After any PostgreSQL restore, run ANALYZE on each database so the query planner has statistics.
- For large PostgreSQL databases the docs suggest piping pg_dump through gzip, splitting output into chunks (for example 2 GB with split -b 2G), or the custom format.

## How to apply it here
- Before a destructive migration, take a custom-format dump of the affected schema and test that pg_restore can read it.
- Pair every pg_dump of a single database with pg_dumpall --globals-only so roles are not lost.
- Restore test copies with ON_ERROR_STOP and --single-transaction, then run ANALYZE before measuring query speed.
- On a managed host such as Supabase, also check the provider's own backup and point-in-time recovery options.
