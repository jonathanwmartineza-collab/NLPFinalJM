# Netlify rollbacks, locked deploys and deploy retention

- Source: Manage deploys — https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview (accessed 2026-11-30)
- Publisher: Netlify
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for delivery-lead: a recovery plan and a release checklist both need a tested way back; this page says how Netlify rolls back, how to freeze publishing during a coordinated release, and how long old deploys survive.

## Key facts
- Netlify versions every deploy, and each deploy can be browsed and previewed at its own unique URL from the site's Deploys tab.
- A Netlify rollback is done with Publish Deploy on the detail page of any successful deploy; it republishes an earlier atomic deploy without a new build, and Netlify calls rollbacks instantaneous.
- After a Netlify rollback on a Git-connected site with auto publishing on, the next Git-triggered production deploy overwrites the rolled-back version.
- Netlify "Lock to stop auto publishing" pins the site to the current published deploy; new deploys still build and wait, ready to publish, but are not published to the main URL.
- A Netlify locked deploy is released with "Unlock to start auto publishing" on the same Deploys list.
- Netlify skips a deploy when a commit message contains [skip ci] or [skip netlify]; for a pull request the marker goes in the title, and for a multi-commit push it goes in the most recent commit.
- A Netlify retry always builds from the HEAD of the branch, even when HEAD differs from the original deploy's commit, and can optionally clear the cache first.
- Netlify deletes deploys automatically after 30 days by default, or 90 days on paid plans; Enterprise can set retention up to 365 days.
- Netlify never automatically deletes the currently published deploy, the most recent successful production deploy, or the most recent successful branch deploy for each branch.
- After a Netlify deploy is deleted, its permalink returns a generic 404 page, so old permalinks are not permanent evidence.
- Netlify manual deploy deletion is permanent, needs the Developer or Team Owner role, and does not restore build minutes or reduce costs.
- Netlify environment variables defined in netlify.toml are not available to the deploy environment; variables set in the UI, CLI or API are.
- The Netlify "Fix with agent" option for a failed deploy starts an agent run that consumes team credits.

## How to apply it here
- Put "rollback target identified" on the release checklist: name the last known-good deploy before publishing a new one.
- During an incident on a Git-connected site, roll back and then lock auto publishing, so the next push does not silently undo the rollback.
- Store evidence (screenshots, test output) in the repository as well, because deploy permalinks can expire after the retention window.
