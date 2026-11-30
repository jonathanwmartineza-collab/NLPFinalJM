# Release engineering principles from the Google SRE book

- Source: Site Reliability Engineering, Chapter 8 - Release Engineering — https://sre.google/sre-book/release-engineering/ (accessed 2026-11-30)
- Publisher: Google (book published by O'Reilly Media)
- Licence: CC BY-NC-ND 4.0 · Copy in repo: link only

Why this matters for delivery-lead: a release checklist is only trustworthy when builds are repeatable and every release has a known content list; this chapter gives the four release-engineering principles and the branch, cherry-pick and rollout rules behind that.

## Key facts
- The SRE book names four release engineering principles: a self-service model, high velocity, hermetic builds, and enforcement of policies and procedures.
- SRE release engineering high velocity means frequent releases with fewer changes between versions, which makes testing and troubleshooting easier.
- The SRE book describes "Push on Green", a release model where every build that passes all tests is deployed.
- An SRE hermetic build gives identical results for the same revision on any machine, uses known versions of tools and dependencies, and does not rely on services outside the build environment.
- SRE release policy enforcement includes requiring code review for nearly all changes and producing an archived report of the changes included in each release.
- In the SRE branching model, a release branch is cut from the mainline at a specific revision and is never merged back; fixes land on the mainline first and are then cherry-picked onto the branch.
- The SRE book says releases should be built from the latest revision that passed all tests, and continuous-build test targets should match the targets that gate a release.
- The SRE book reruns unit tests on the release branch at release time, because cherry-picks can create code that exists nowhere on the mainline.
- SRE rollout strategy should match the service's risk: development environments may deploy hourly, large user-facing services may start in one cluster and expand exponentially, and sensitive infrastructure may roll out over several days.
- A canary deployment in the SRE book starts a few jobs of the new release in production before the wider rollout.
- The SRE book stores configuration in the source repository under strict code review, because configuration changes can cause instability.
- The SRE book's conclusion is to budget for release engineering at the start of development, because good practices cost less early than retrofitted later.

## How to apply it here
- Write the release checklist as policy first, then automate it: policies must exist before tools can enforce them.
- Release from the last commit that passed the full gate run, and attach a list of the changes since the previous release.
- For a static site, a deploy preview plays the canary's role: verify it before promoting to production.
