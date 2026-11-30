# PostgreSQL date and time types: timestamptz, intervals and time zones

- Source: PostgreSQL 19 documentation: 8.5. Date/Time Types — https://www.postgresql.org/docs/current/datatype-datetime.html (accessed 2026-11-30)
- Publisher: The PostgreSQL Global Development Group
- Licence: PostgreSQL · Copy in repo: link only

Why this matters for data-engineer: bookings, logs and retention rules depend on storing time correctly. This page explains how each type stores time and the time zone traps that cause off-by-hours bugs.

## Key facts
- PostgreSQL timestamp and timestamptz each take 8 bytes, cover 4713 BC to 294276 AD and have 1 microsecond resolution; date takes 4 bytes with 1 day resolution.
- PostgreSQL interval takes 16 bytes and stores three separate fields, months, days and microseconds, because months vary in length and a day can have 23 or 25 hours across daylight-saving changes.
- In PostgreSQL, plain timestamp means timestamp without time zone, as the SQL standard requires; timestamptz is the accepted abbreviation for timestamp with time zone.
- PostgreSQL timestamp without time zone silently ignores any time zone in the input, so TIMESTAMP '2004-10-19 10:23:54+02' drops the +02.
- PostgreSQL timestamptz converts input to UTC using the stated offset (or the TimeZone setting if none) and stores it as UTC; the original zone is not kept and cannot be recovered.
- PostgreSQL timestamptz output is converted from UTC to the session's TimeZone setting; use AT TIME ZONE to show another zone.
- The PostgreSQL docs recommend against time with time zone (timetz), because a time without a date cannot account for daylight-saving changes.
- PostgreSQL time, timestamp and interval accept a fractional-seconds precision p from 0 to 6.
- PostgreSQL special inputs 'now', 'today', 'tomorrow' and 'yesterday' are fixed when converted, so in views, functions and prepared statements use CURRENT_DATE or CURRENT_TIMESTAMP instead.
- PostgreSQL 'now' means the start time of the current transaction, and 'infinity' and '-infinity' sort after and before every other timestamp.
- The PostgreSQL docs recommend ISO 8601 dates such as 1999-01-08, which read the same under every DateStyle; 1/8/1999 means January 8 in MDY but August 1 in DMY.
- PostgreSQL accepts full IANA zone names such as America/New_York, which follow daylight-saving rules, and abbreviations such as EST, which are fixed offsets and cannot be used as the TimeZone setting.
- POSIX-style time zone specifications in PostgreSQL use the opposite sign convention from ISO 8601, so they are easy to get backwards.

## How to apply it here
- Use timestamptz for every created_at, updated_at, booking and event time; avoid plain timestamp for real instants.
- Store the user's IANA zone name in its own column when local wall-clock time matters (for example a booking at 9:00 local time).
- Use interval for durations such as retention periods, and compare with now() rather than literal 'now' inside stored definitions.
