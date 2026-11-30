# Google SRE: reliable product launches and the launch checklist

- Source: Reliable Product Launches at Scale (Site Reliability Engineering book) — https://sre.google/sre-book/reliable-product-launches/ (accessed 2026-11-30)
- Publisher: Google (official free online edition of the Site Reliability Engineering book at sre.google)
- Licence: unconfirmed · Copy in repo: link only

Why this matters for red-team-reviewer: "Is our app ready to ship?" is a launch review. Google's launch-coordination chapter gives a tested structure for what to check and which risks to ask about first.

## Key facts
- The Google SRE book defines a launch as any new code that introduces an externally visible change to an application, and notes Google sometimes performs up to 70 launches per week.
- Google's Launch Coordination Engineering (LCE) team audits launches against reliability standards, coordinates teams and signs off on launches it judges safe; LCE became a full-time team in 2004.
- The Google SRE book says a good launch process is lightweight, robust, thorough, scalable and adaptable.
- The Google launch checklist covers architecture and dependencies, integration, capacity planning, failure modes, client behaviour, processes and automation, development process, external dependencies and rollout planning.
- The Google SRE book reports some launches reached 15 times their initial traffic estimate, so capacity planning must include redundancy beyond the expected peak.
- The Google launch checklist pairs each question with a concrete action, for example: storing persistent data means implementing backups, and possible abuse means adding rate limits and quotas.
- The Google SRE book says every launch checklist question must be justified, ideally by a past launch failure, and every action item must be concrete and practical.
- Google's reliable-launch techniques include gradual and staged rollouts (canaries, then one datacentre, then global) with automatic rollback when validation fails.
- Google uses feature flags to expose changes to roughly 1 to 10 percent of users first, so a change can be measured and reverted independently.
- The Google SRE book says clients should retry with exponential backoff and jitter, retry network errors but not 4xx errors, and avoid synchronised spikes.
- The Google SRE book says load testing is required for most launches, because services can degrade non-linearly near overload.
- The Google SRE book describes kill switches that let a team disable a feature without shipping a new client version.
- By 2008, about 30 percent of Google launches were classed as low-risk, for example no new server binaries and under 10 percent traffic growth, and got a streamlined review.
- The Google SRE book says documenting manual launch steps lets any team member carry them out in an emergency.

## How to apply it here
- Turn the checklist topics into the release-gate review: for each, record pass/partial/fail/NOT RUN with evidence.
- For a static site, the key launch risks are dependency failure (a CDN or model download), client behaviour on weak devices, and rollback; ask how each is handled.
- A launch with no rollback plan or kill switch is a blocker for anything risky.
