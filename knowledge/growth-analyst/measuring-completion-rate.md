# Measuring completion rate (a funnel's end-to-end conversion)

- Source: Measuring completion rate — https://www.gov.uk/service-manual/measuring-success/measuring-completion-rate (accessed 2026-11-30)
- Publisher: Government Digital Service (GOV.UK Service Manual)
- Licence: OGL-UK-3.0 · Copy in repo: link only

Why this matters for growth-analyst: completion rate is the simplest funnel metric, but it is easy to get wrong. This guide defines the numerator, denominator, start and end points, and the tricky cases (save and return, eligibility checks, bots).

## Key facts
- Completion rate, in the GOV.UK Service Manual, is the number of digital transactions users complete as a percentage of all digital transactions users start.
- To calculate completion rate, divide completed transactions (numerator) by all started transactions, including partially completed and failed ones (denominator), and show it as a percentage.
- GOV.UK says completion rate should count only genuine users, so analytics must exclude internal users, test users and web robots.
- A transaction, per GOV.UK, is an exchange of money, information, permission, or goods or services, with clearly defined start and end points and a change recorded in a system.
- General advice or enquiries, informal complaints and plain website visits are not transactions for completion-rate purposes, because they lack defined start and end points.
- A transaction counts as completed when the user finishes the task, such as submitting an application, making a payment or making a booking, even if the application is later unsuccessful.
- A failed transaction, per GOV.UK, is one where the user gives up before reaching a defined end (confirmation) page, including abandoning from an error page.
- GOV.UK advises giving each step of a service a unique URL so each step can be identified in the analytics tool.
- A transaction usually starts when the user continues from the service's start page, and users should not be able to bypass the start page through links or search results.
- Services often have several end points, such as eligible and not-eligible outcomes, and reaching any defined end page counts as finishing the transaction.
- For save-and-return services, starts must be matched to later completions, for example with cohort analysis and custom dimensions.
- Users who abandon after failing an eligibility check should not be counted as having started; users who carry on after failing it should be counted as started.
- GOV.UK says completion rates cannot be measured until a service is in public beta, and must be measured every month once published.
- In discovery, GOV.UK suggests using legacy or offline data, such as contact centre data or search terms, to calculate a baseline completion rate.

## How to apply it here
- Define completion with one named start event and named end events (for example task_started and task_completed) before launch.
- Filter out internal traffic, test accounts and bots before computing any funnel rate.
- Give each funnel step a distinct page or event so the biggest drop-off can be located.
- Report completion monthly against a baseline, and handle save-and-return users by cohort rather than by session.
