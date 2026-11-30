# Netlify error reference: failed builds, stuck deploys and page-not-found

- Source: Error reference — https://docs.netlify.com/resources/troubleshooting/error-reference/ (accessed 2026-11-30)
- Publisher: Netlify
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for devops-engineer: the most common visitor question is "my Netlify deploy failed, why?"; this page explains how Netlify reports a failed build, where the real error is, and what to do with stuck or blank deploys.

## Key facts
- A Netlify build that fails reports "Build script returned non-zero exit code" followed by "Failing build: Failed to build site"; the exit code itself does not identify the problem.
- To find the cause of a Netlify non-zero exit code, open Deploys, choose the failed deploy, open the build log and scroll up from the exit-code line to the first error printed before it.
- Netlify offers a "Why did it fail?" button on the deploy details page or on a pull request, which gives a diagnosis and suggested fix at no credit cost.
- The Netlify "Fix with agent" option starts an agent run that consumes team credits, unlike "Why did it fail?".
- For a Netlify deploy that appears to make no progress (a deploy timeout), the documented fix is to retry with "Retry without cache with the latest branch commit".
- A Netlify drag-and-drop deploy stuck in "Uploading" or "In progress" for more than 10 minutes will never publish and can simply be dropped again; repeated failures mean deploying with Git or the CLI instead.
- Netlify drag-and-drop deploys work best under 50 MB, individual files over 10 MB are likely to get stuck, and the browser needs free memory of about 4 times the uncompressed site size.
- A Netlify drag-and-drop deploy needs an index.html in the project root, with assets kept inside a folder.
- The most common cause of a Netlify "Page not found" error on a deploy that looks successful is a missing index.html in the root of the published directory.
- Netlify SSL status for a custom domain is checked under Domain management then HTTPS; listed symptoms include a certificate stuck on "Waiting on DNS propagation" for more than 48 hours and "DNS verification failed".
- A Netlify payment form error at the dashboard is often caused by ad blockers or browser extensions; the documented first step is an incognito window with extensions disabled.

## How to apply it here
- When diagnosing a failed deploy, quote the first real error above the "non-zero exit code" line and name the build stage it came from (dependency install, a Python step, the Vite build).
- If the deploy succeeded but the live site shows Page not found, confirm the publish directory (for a Vite app usually a dist folder) contains index.html.
- Prefer "Why did it fail?" over "Fix with agent" on a Free plan, because only the agent run spends credits.
