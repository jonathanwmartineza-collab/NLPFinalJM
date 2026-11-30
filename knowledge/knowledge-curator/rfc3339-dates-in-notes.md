# Writing unambiguous dates: RFC 3339, the Internet profile of ISO 8601

- Source: RFC 3339: Date and Time on the Internet: Timestamps — https://www.rfc-editor.org/rfc/rfc3339 (accessed 2026-11-30)
- Publisher: RFC Editor (IETF Standards Track, July 2002)
- Licence: copyright The Internet Society (2002); the RFC's copyright statement allows copying and derivative works that explain it, provided the notice is kept · Copy in repo: link only

Why this matters for knowledge-curator: every note carries "accessed", "Last reviewed" and "Review by" dates; writing them as RFC 3339 full-dates (YYYY-MM-DD) keeps them unambiguous worldwide, sortable as text and easy for a freshness script to check.

## Key facts
- RFC 3339 defines a date and time format for Internet protocols that is a profile, and a conformant subset, of the ISO 8601 extended format using the Gregorian calendar.
- RFC 3339 full-date is date-fullyear "-" date-month "-" date-mday, with a 4-digit year, a 2-digit month 01 to 12 and a 2-digit day, for example 2026-11-30.
- RFC 3339 section 3 says Internet protocols MUST generate four-digit years, and two-digit years are deprecated because they are ambiguous.
- RFC 3339 date-time joins full-date and full-time with "T", for example 1985-04-12T23:20:50.52Z; applications may choose a space instead of "T" for readability, and generators SHOULD use upper-case T and Z.
- RFC 3339 time-offset is either "Z" (UTC, offset 00:00) or a numeric offset such as -08:00, calculated as local time minus UTC, so 18:50:00-04:00 equals 22:50:00Z.
- RFC 3339 section 4.3 says an offset of "-00:00" means the UTC time is known but the local offset is unknown, which differs from "Z" or "+00:00".
- RFC 3339 section 5.1 notes that when all timestamps share one time zone notation and the same fraction digits, sorting the strings as text gives time order.
- RFC 3339 section 5.2 gives "10/11/1996" as an example of a date format unsuitable for global interchange because countries read it differently.
- RFC 3339 section 5.4 says a date format should not include the day of the week, because redundant information can contradict the date.
- RFC 3339 limits the hour to 00 to 23 (ISO 8601 allows 24) and allows second 60 only for leap seconds.
- RFC 3339 day limits are 31 for January, March, May, July, August, October and December, 30 for April, June, September and November, and 28 or 29 for February.
- RFC 3339 defines a leap year as divisible by 4, except century years, which must also be divisible by 400.
- RFC 3339 was updated by RFC 9557, according to the RFC Editor page header.

## How to apply it here
- Write every note date as YYYY-MM-DD (for example "accessed 2026-11-30"), never as 30/11/2026 or Nov 30.
- Keep dates in one format across all notes so a script can sort them and flag notes whose "Review by" date has passed.
- When a source gives only a local date and time, record the date it shows and do not invent a time zone.
- Do not add weekday names to dates in notes; RFC 3339 treats them as redundant and error-prone.
