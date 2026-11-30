# SOURCE_DATE_EPOCH: reproducible timestamps in build output

- Source: SOURCE_DATE_EPOCH specification — https://reproducible-builds.org/specs/source-date-epoch/ (accessed 2026-11-30)
- Publisher: Reproducible Builds project
- Licence: MIT-style permission notice (as stated on the page) · Copy in repo: link only

Why this matters for python-build-engineer: a build that embeds "now" (in JSON metadata, zip entry dates or file headers) produces different files on every run; SOURCE_DATE_EPOCH is the agreed standard for replacing that time with one fixed, source-derived value.

## Key facts
- SOURCE_DATE_EPOCH is a UNIX timestamp: the number of seconds since 1 January 1970 00:00:00 UTC, not counting leap seconds.
- SOURCE_DATE_EPOCH must be an ASCII integer with no fractional part, the same form as the output of the date +%s command, and is passed through the normal environment.
- Under the SOURCE_DATE_EPOCH specification, build processes must use the SOURCE_DATE_EPOCH value for embedded timestamps instead of the current date and time.
- Under the SOURCE_DATE_EPOCH specification, timestamps that are specific to one build run must be clamped so that none is later than SOURCE_DATE_EPOCH; GNU tar's --clamp-mtime option is the example given.
- Under the SOURCE_DATE_EPOCH specification, a build process should exit with a non-zero error code when the SOURCE_DATE_EPOCH value is malformed, rather than guessing.
- Under the SOURCE_DATE_EPOCH specification, a build process must not unset SOURCE_DATE_EPOCH for its child processes when the variable is already set.
- The SOURCE_DATE_EPOCH value should depend only on the source code, normally the source's last modification time; for developers, the date of the latest version-control commit is the suggested choice.
- The SOURCE_DATE_EPOCH specification says formatting a timestamp for people should be deferred to run time, so each user sees it in their own locale and time zone.
- The SOURCE_DATE_EPOCH specification revision 1.1 (27 November 2017) added timestamp clamping; revision 1.0 dates from 1 September 2015, and MUST and SHOULD follow RFC 2119.
- The SOURCE_DATE_EPOCH specification notes that git does not set source file modification times itself, so tools relying on file times may also need those updated.

## How to apply it here
- If a Python build step must write a build date, read SOURCE_DATE_EPOCH when it is set and fall back to a fixed value derived from the last commit, so two builds of the same commit produce identical JSON.
- Use the same value for zip entry dates (for example in zipfile.ZipInfo date_time) so a regenerated data zip is byte-identical.
- Store the timestamp as a number or ISO UTC string and let the website format it for the visitor, as the specification recommends.
- Make the build script exit non-zero if SOURCE_DATE_EPOCH is present but not a plain integer, matching the specification and the fail-loudly rule.
