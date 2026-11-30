# Cohort retention analysis: inclusion, return and calculation types

- Source: [GA4] Cohort exploration - Analytics Help — https://support.google.com/analytics/answer/9670133?hl=en (accessed 2026-11-30)
- Publisher: Google (Google Analytics Help Center)
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for growth-analyst: retention should be read by cohort, not as one average. This page defines the parts of a cohort table precisely, including the difference between standard, rolling and cumulative retention, which changes what a "week 5 retained user" means.

## Key facts
- A cohort, in Google Analytics 4, is a group of users who share a common characteristic identified by a dimension, for example all users with the same acquisition date.
- A Google Analytics 4 cohort exploration needs an inclusion criterion (the condition that adds a user to a cohort) and a return criterion (a later condition the user must meet).
- Google Analytics 4 cohort inclusion options are first touch (acquisition date), any event, any transaction, any conversion, or a specific named event.
- Google Analytics 4 cohort return options are any event, any transaction, any conversion, or a specific named event within the exploration period.
- Google Analytics 4 cohorts use device data only; User-ID is not considered when building a cohort.
- Google Analytics 4 cohort granularity can be daily (midnight to midnight in the property time zone), weekly (Sunday to Saturday, not a rolling 7 days) or monthly (calendar month).
- In a daily Google Analytics 4 cohort table, the day 1 cell for a January 1 cohort counts users who met the inclusion criterion on January 1 and the return criterion on January 2.
- Standard cohort calculation counts users who meet the return criterion in that individual period, regardless of other periods.
- Rolling cohort calculation counts users who meet the return criterion in that period and every previous period; Google says this suits publishers tracking regular returning users.
- Cumulative cohort calculation counts users who met the return criterion in any period up to that one.
- Google's worked example for week 5: a user who bought only in week 5, one who bought every week, and one who bought in weeks 1 and 2 give Standard = 2 users, Rolling = 1 user and Cumulative = 3 users.
- A Google Analytics 4 cohort breakdown dimension, such as device category, attributes each user only to the first breakdown value that applied to them.
- Google Analytics 4 cohort exploration shows at most 60 cohorts and at most the top 15 values of a breakdown dimension.
- Demographic dimensions in Google Analytics 4 cohorts are subject to thresholding, so users in cohorts too small to protect anonymity are left out.
- Google suggests cohorts with an error event as inclusion and app_remove as return, to see how product quality affects retention.

## How to apply it here
- Define retention with an explicit inclusion event (for example first lesson completed) and return event, plus the granularity.
- State whether a retention number is standard, rolling or cumulative; rolling is the strictest and cumulative the most generous.
- Read retention per weekly cohort; a curve that flattens above zero across cohorts is the signal to look for.
- Avoid small demographic breakdowns; they reduce privacy and are suppressed anyway.
