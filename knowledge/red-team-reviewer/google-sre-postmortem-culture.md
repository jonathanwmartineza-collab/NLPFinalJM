# Blameless postmortems: when to write one and how to review it

- Source: Postmortem Culture: Learning from Failure (Site Reliability Engineering book) — https://sre.google/sre-book/postmortem-culture/ (accessed 2026-11-30)
- Publisher: Google (official free online edition of the Site Reliability Engineering book at sre.google)
- Licence: unconfirmed · Copy in repo: link only

Why this matters for red-team-reviewer: the reviewer criticises the work, never the person, and runs pre-mortems. The SRE postmortem chapter gives the blameless rules and the questions a reviewer asks of an incident write-up.

## Key facts
- The Google SRE book defines a postmortem as a written record of an incident's impact, the actions taken to mitigate or resolve it, the root causes and the follow-up actions to prevent recurrence.
- The Google SRE book lists postmortem triggers: user-visible downtime or degradation past a threshold, any data loss, on-call intervention such as a rollback, resolution time past a threshold, and a monitoring failure.
- The Google SRE book says postmortem criteria should be defined before an incident happens, and any stakeholder may request a postmortem.
- A blameless postmortem, per the Google SRE book, focuses on contributing causes without blaming an individual or team and assumes people acted reasonably on the information they had.
- The Google SRE book says blame makes people hide problems, and that blameless postmortem culture came from healthcare and avionics.
- The Google SRE book says blameless does not mean silent: a postmortem must still name where the service can improve, and fixes target systems and processes rather than people.
- Google SRE postmortem reviewers ask whether key incident data was kept, whether the impact assessment is complete, whether the root cause is deep enough, whether the action plan and bug priorities fit, and whether outcomes were shared.
- In the Google SRE process, a postmortem draft gets a senior-engineer review before wider sharing, and finished postmortems go into a team or organisation repository.
- The Google SRE book's phrase "An unreviewed postmortem might as well never have existed" stresses that review is part of the postmortem.
- Google SRE practices for spreading postmortem learning include a postmortem-of-the-month newsletter, postmortem reading clubs and Wheel of Misfortune role-play of past incidents for new engineers.
- The Google SRE book says teams that write many postmortems must not be stigmatised for it.
- The Google SRE book's example praises an engineer whose release took a critical service down for four minutes, because the immediate rollback limited the outage.
- Google SRE postmortems use a shared template with metadata fields so incidents can be analysed for trends.

## How to apply it here
- Write release-gate findings in blameless form: describe the system gap and the fix, never who caused it.
- Agree postmortem triggers for the live site in advance, for example a broken deploy rolled back or the chat failing for all visitors.
- Use the five reviewer questions above as the checklist when reviewing an incident report.
