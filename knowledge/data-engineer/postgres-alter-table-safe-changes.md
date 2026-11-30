# Changing live PostgreSQL tables safely with ALTER TABLE

- Source: PostgreSQL 19 documentation: ALTER TABLE — https://www.postgresql.org/docs/current/sql-altertable.html (accessed 2026-11-30)
- Publisher: The PostgreSQL Global Development Group
- Licence: PostgreSQL · Copy in repo: link only

Why this matters for data-engineer: "add a field without breaking the live site" depends on which ALTER TABLE forms rewrite the table and which locks they take. This page states both.

## Key facts
- PostgreSQL ALTER TABLE takes an ACCESS EXCLUSIVE lock unless the docs note otherwise, and when several subcommands are combined it takes the strictest lock any of them needs.
- PostgreSQL ALTER TABLE ADD COLUMN with no default, or with a non-volatile DEFAULT such as now(), does not rewrite the table: the default is stored in table metadata, so the change is fast even on large tables.
- PostgreSQL ALTER TABLE ADD COLUMN forces a full table and index rewrite when the default is volatile (for example clock_timestamp()), or the column is a stored generated column, an identity column, or a domain with constraints.
- PostgreSQL ALTER TABLE ADD COLUMN IF NOT EXISTS raises no error when the column already exists, which makes migration scripts safe to re-run.
- PostgreSQL ALTER COLUMN ... TYPE normally rewrites the whole table and its indexes and may temporarily need up to double the disk space; changing text to varchar (or back) without a collation change avoids the index rebuild.
- PostgreSQL ALTER COLUMN ... TYPE drops the column's statistics, so the docs recommend running ANALYZE on the table afterwards.
- PostgreSQL SET NOT NULL scans the whole table to check for nulls, but skips the scan when a valid CHECK constraint already proves no null can exist.
- PostgreSQL ADD CONSTRAINT ... NOT VALID is allowed for foreign-key, CHECK and not-null constraints; it skips checking existing rows but enforces the rule for new inserts and updates.
- PostgreSQL VALIDATE CONSTRAINT checks a NOT VALID constraint later while holding only a SHARE UPDATE EXCLUSIVE lock, so normal reads and writes continue.
- PostgreSQL ADD FOREIGN KEY needs only a SHARE ROW EXCLUSIVE lock, taken on both the table and the referenced table.
- PostgreSQL DROP COLUMN does not physically remove the data; the column becomes invisible and its space is reclaimed as rows are updated or when the table is rewritten.
- PostgreSQL DROP COLUMN needs CASCADE if a view or foreign key outside the table depends on the column; RESTRICT is the default.
- PostgreSQL RENAME CONSTRAINT also renames the constraint's underlying index and does not touch stored data.

## How to apply it here
- To add a required field to a live users table: add it nullable (or with a constant default), backfill in batches, add a CHECK (col IS NOT NULL) NOT VALID, VALIDATE it, then SET NOT NULL.
- Add foreign keys to big tables as NOT VALID first and VALIDATE CONSTRAINT in a later step.
- Avoid volatile defaults and column type changes on large tables during busy hours, because they rewrite the table under an exclusive lock.
