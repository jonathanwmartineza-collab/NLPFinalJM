# PostgreSQL json and jsonb: storage, operators and indexes

- Source: PostgreSQL 19 documentation: 8.14. JSON Types — https://www.postgresql.org/docs/current/datatype-json.html (accessed 2026-11-30)
- Publisher: The PostgreSQL Global Development Group
- Licence: PostgreSQL · Copy in repo: link only

Why this matters for data-engineer: the agent uses JSONB for flexible extras and needs to know when it can be indexed and what it silently changes about the stored data.

## Key facts
- PostgreSQL json stores an exact copy of the input text, while jsonb stores a decomposed binary form that is slightly slower to insert but significantly faster to process because it is not reparsed.
- PostgreSQL jsonb does not keep whitespace, object key order or duplicate keys (only the last value of a duplicate key survives); the json type keeps all three.
- The PostgreSQL docs recommend that most applications store JSON as jsonb unless they need legacy behaviour such as preserved key order.
- PostgreSQL jsonb maps JSON numbers to numeric and rejects values outside numeric's range; systems that use IEEE 754 doubles may lose precision when exchanging these numbers.
- PostgreSQL jsonb rejects the escape \u0000 and requires a UTF8 database encoding for strict RFC 7159 conformance.
- PostgreSQL jsonb containment (@>) tests whether one document contains another: array order and duplicates do not matter, but nesting must match structurally.
- PostgreSQL jsonb existence operator ? tests whether a string is a top-level key or array element; it does not look at values or nested keys.
- PostgreSQL jsonb updates follow normal row locking: any update locks the whole row, so the docs advise keeping JSON documents to a manageable size.
- The default PostgreSQL GIN operator class for jsonb, jsonb_ops, supports ?, ?|, ?&, @>, @? and @@.
- The PostgreSQL GIN operator class jsonb_path_ops supports only @>, @? and @@, but is usually much smaller and faster for containment searches; it cannot efficiently find empty structures such as {"a": {}}.
- A PostgreSQL GIN expression index on one key, such as USING GIN ((jdoc -> 'tags')), is likely smaller and faster than an index on the whole document but only helps queries on that key.
- PostgreSQL B-tree and hash indexes on jsonb are mainly useful for equality of complete documents.
- PostgreSQL jsonb subscripting allows reads like col['a']['b'] and updates like UPDATE t SET col['key'] = '1'; the assigned value must be a jsonb literal, and missing intermediate objects are created.

## How to apply it here
- Use jsonb, not json, for flexible attributes; move any field you filter, join or constrain on often into a real column.
- Index jsonb columns queried with @> using GIN with jsonb_path_ops; keep jsonb_ops only when key-exists queries (?) are needed.
- Never store money or IDs that must round-trip exactly to JavaScript as large JSON numbers; use strings or real numeric columns.
