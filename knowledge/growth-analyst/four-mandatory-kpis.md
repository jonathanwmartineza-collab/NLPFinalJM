# The four mandatory service KPIs and how to publish them

- Source: Data you must publish — https://www.gov.uk/service-manual/measuring-success/data-you-must-publish (accessed 2026-11-30)
- Publisher: Government Digital Service (GOV.UK Service Manual)
- Licence: OGL-UK-3.0 · Copy in repo: link only

Why this matters for growth-analyst: when someone asks "which KPIs should every service track?", GOV.UK gives a tested minimum set of four, plus where the data comes from and how to publish it in an open format.

## Key facts
- GOV.UK services must publish data on four mandatory key performance indicators (KPIs): cost per transaction, user satisfaction, completion rate and digital take-up.
- The GOV.UK Service Manual says services should also publish data on their other KPIs, beyond the four mandatory ones.
- GOV.UK calls the four mandatory KPIs a minimum; teams need more data to work out whether a service meets user needs.
- Sources for GOV.UK service performance data include service desks and call centres, back-end monitoring of response times and availability, web analytics, surveys and finance data.
- GOV.UK user satisfaction data is gathered manually: download ratings, remove the free-text comments, then compute an overall percentage satisfaction score and rating.
- A GOV.UK user satisfaction score should include how many users gave feedback and the count at each satisfaction level, such as very dissatisfied and dissatisfied.
- The GOV.UK data file fields are transactions, cost, cost per transaction, digital take-up, completion rate, five user satisfaction counts (very dissatisfied to very satisfied) and user satisfaction as a percentage.
- GOV.UK performance data must use open, machine-readable formats, normally JSON or CSV unless a public dashboard offers another open format.
- GOV.UK advises using as few files as possible, one file per release, published as a single data set rather than separate files for each update.
- GOV.UK services should publish performance data as often as they can, and at least monthly.
- GOV.UK performance data must be added to data.gov.uk under the "Digital service performance" topic.
- The GOV.UK Performance Platform closed in March 2021, so services can no longer share performance data through it.
- GOV.UK notes that any data visualisation of performance data must be accessible to users of assistive technology.

## How to apply it here
- Start any KPI set with a completion rate, a satisfaction score, a cost per successful task and an adoption measure, then add product-specific inputs.
- Strip free-text comments before reporting satisfaction numbers, and publish counts per rating level, not only the average.
- Keep a monthly KPI snapshot in a single machine-readable file (CSV or JSON) so trends are easy to compare.
- Make any KPI chart readable by screen readers, for example with a data table alongside it.
