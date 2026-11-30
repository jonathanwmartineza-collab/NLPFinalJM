# PostgreSQL transaction isolation levels and retries

- Source: PostgreSQL 19 documentation: 13.2. Transaction Isolation — https://www.postgresql.org/docs/current/transaction-iso.html (accessed 2026-11-30)
- Publisher: The PostgreSQL Global Development Group
- Licence: PostgreSQL · Copy in repo: link only

Why this matters for data-engineer: bookings, balances and counters break under concurrency unless the isolation level and retry policy are chosen on purpose. This page defines what each PostgreSQL level does and does not prevent.

## Key facts
- PostgreSQL transaction isolation: PostgreSQL accepts all four SQL-standard level names but implements only three; Read Uncommitted behaves exactly like Read Committed, so PostgreSQL never allows dirty reads.
- PostgreSQL Read Committed is the default isolation level; each statement sees a snapshot of data committed before that statement began, so two SELECTs in one transaction can return different data.
- In PostgreSQL Read Committed, an UPDATE or DELETE that hits a row changed by a concurrent transaction waits for it, then re-checks its WHERE clause against the new row version; the docs call this fine for simple cases but unsuitable for complex search conditions.
- PostgreSQL Repeatable Read takes one snapshot at the first non-transaction-control statement, and unlike the SQL standard it also prevents phantom reads; it is implemented as Snapshot Isolation.
- PostgreSQL Repeatable Read fails an update of a row another transaction changed and committed with "could not serialize access due to concurrent update"; the application must retry the whole transaction.
- PostgreSQL Serializable uses Serializable Snapshot Isolation (SSI): it behaves like Repeatable Read plus monitoring, and raises a serialization failure when the result could not match any serial order of the transactions.
- PostgreSQL serialization failures always return SQLSTATE 40001; the advice is to abort and retry the entire transaction from the start, and only transactions that write ever need a retry.
- PostgreSQL Serializable predicate locks (shown in pg_locks with mode SIReadLock) do not block and cannot cause deadlock.
- SERIALIZABLE READ ONLY DEFERRABLE waits until it can get a safe snapshot; its results are valid as soon as read, and it is the only case where Serializable blocks when Repeatable Read would not.
- PostgreSQL sequences are not transactional: a serial or identity counter that advanced inside a rolled-back transaction is not rolled back, so gaps in IDs are normal.
- PostgreSQL Serializable performance tips: declare READ ONLY when possible, limit active connections with a pool, keep transactions small, and avoid idle-in-transaction sessions (idle_in_transaction_session_timeout).
- PostgreSQL Serializable can still raise unique violations between overlapping inserts unless every inserting transaction checks for the key first.
- PostgreSQL INSERT ... ON CONFLICT DO UPDATE under Read Committed guarantees each proposed row is either inserted or updated, barring unrelated errors.

## How to apply it here
- For a booking system that must never double-book, either use Serializable with a 40001 retry loop or enforce the rule in the schema (for example an EXCLUDE constraint).
- Wrap every Repeatable Read or Serializable transaction in client code that retries on SQLSTATE 40001 a few times with a short back-off.
- Do not treat gaps in serial or identity IDs as data loss; they come from rolled-back transactions.
