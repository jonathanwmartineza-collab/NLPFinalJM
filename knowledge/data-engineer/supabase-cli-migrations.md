# Supabase CLI database migrations: local to production

- Source: Supabase Docs: Database Migrations (Deployment) — https://supabase.com/docs/guides/deployment/database-migrations (accessed 2026-11-30)
- Publisher: Supabase
- Licence: unconfirmed · Copy in repo: link only

Why this matters for data-engineer: the agent's rule is migrations versioned in the repo and tested on a fresh database. This page gives the exact Supabase CLI workflow and the mistakes that break migration history.

## Key facts
- Supabase CLI command supabase migration new <name> creates a timestamped SQL file in the supabase/migrations folder, named <timestamp>_<name>.sql, and migrations are applied in timestamp order.
- Supabase CLI command supabase migration up applies pending migrations to the local database.
- Supabase CLI command supabase db reset reapplies every migration from scratch and then runs the seed file supabase/seed.sql, which makes it the standard fresh-database test.
- Supabase CLI command supabase db diff -f <name> turns schema changes made in the local Dashboard into a new migration file.
- To deploy Supabase migrations: supabase login, then supabase link to the remote project, then supabase db push --remote; add --include-seed to also seed the remote database.
- Supabase docs suggest supabase db push --yes --remote for non-interactive CI/CD, for example on merge to the main branch, or Supabase Branching as an alternative.
- Supabase records applied remote migrations in the table supabase_migrations.schema_migrations; supabase migration list --remote shows where local and remote history diverge.
- Supabase docs warn never to change the remote database directly in the SQL editor or Table Editor, because it bypasses migration history and makes db push fail with sync errors.
- Supabase CLI command supabase db pull --remote captures the current remote schema into a new migration file, which repairs history after someone changed production by hand.
- Supabase CLI command supabase migration repair --status applied (or reverted) only edits the tracking table and runs no SQL, so use it only when the real database state is already correct.
- Supabase docs advise that only one person or pipeline runs db push at a time, because concurrent pushes from different machines can conflict.
- Supabase docs suggest raising lock_timeout inside a migration file if a migration fails with a lock timeout error.
- In a Supabase team workflow each developer commits supabase/migrations to git and runs supabase db reset after pulling teammates' migrations.

## How to apply it here
- Keep every schema change as a file under supabase/migrations and prove it with supabase db reset before pushing.
- Never "quick fix" production in the dashboard; if it happened, run supabase db pull --remote and commit the result.
- Run db push from exactly one place, ideally a CI job on main, and never edit a migration that has already been applied.
