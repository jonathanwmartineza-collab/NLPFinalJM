# Blameless postmortems from the Google SRE book

- Source: Site Reliability Engineering, Chapter 15 - Postmortem Culture: Learning from Failure — https://sre.google/sre-book/postmortem-culture/ (accessed 2026-11-30)
- Publisher: Google (book published by O'Reilly Media)
- Licence: CC BY-NC-ND 4.0 · Copy in repo: link only

Why this matters for delivery-lead: a recovery plan after a slip or an outage should end in learning, not blame; this chapter defines the postmortem, its triggers and its review criteria.

## Key facts
- The SRE book defines a postmortem as a written record of an incident: its impact, the actions taken to mitigate or resolve it, its root causes, and follow-up actions to prevent recurrence.
- The three goals of an SRE postmortem are to document the incident, understand all contributing root causes, and put preventive actions in place.
- Common SRE postmortem triggers are user-visible downtime or degradation beyond a threshold, any data loss, on-call intervention such as a rollback, resolution time above a threshold, and a monitoring failure.
- The SRE book says postmortem trigger criteria should be defined before an incident happens, and any stakeholder may request a postmortem for any event.
- A blameless postmortem focuses on contributing causes without blaming an individual or team, assuming everyone acted with good intentions on the information they had.
- The SRE book says blameless does not mean uncritical: a postmortem still names where services must improve, but does so constructively.
- The SRE book warns that blame drives incidents underground and increases risk, so a team must not be stigmatized for writing many postmortems.
- SRE postmortem review checks five things: key incident data collected, impact assessment complete, root cause analyzed deeply enough, action plan and bug priorities appropriate, and stakeholders told the outcome.
- The SRE book's rule "no postmortem left unreviewed" means regular review sessions close open comments, and finished postmortems go into a shared repository.
- The SRE book says postmortems never include identifying user data when shared widely.
- SRE practices for spreading postmortem lessons include a postmortem of the month, a discussion group, reading clubs and the Wheel of Misfortune role-play for new engineers.
- To overcome the time cost, the SRE book suggests a trial period of several complete postmortems, public recognition of good ones, and visible participation by senior leaders.

## How to apply it here
- Write a short blameless postmortem whenever a milestone misses its date badly or a production deploy is rolled back.
- Every postmortem action item gets one owner and a milestone, so the fix enters the plan instead of a document.
