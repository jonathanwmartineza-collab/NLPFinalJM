# Netlify Deploy Previews for review before release

- Source: Deploy Previews — https://docs.netlify.com/deploy/deploy-types/deploy-previews/ (accessed 2026-11-30)
- Publisher: Netlify
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for delivery-lead: the walking-skeleton rule and evidence-based status both lean on a deploy preview link; this page says when Netlify makes one, what its URL looks like and how to keep it private.

## Key facts
- A Netlify Deploy Preview lets a team preview and share changes for feedback before they go live, without publishing them to production.
- Netlify builds a Deploy Preview automatically when a pull or merge request is opened in a connected repository from GitHub, GitLab, Bitbucket, Azure DevOps or Cursor Origin, or when an agent run changes a file.
- A Netlify Deploy Preview for a pull request is built only when the base branch is a production branch or a branch with branch deploys enabled.
- A Netlify Deploy Preview URL for a pull request follows the pattern deploy-preview-<PR number>--<site>.netlify.app, for example deploy-preview-42--mysitename.netlify.app.
- A Netlify Deploy Preview URL returns Not Found until the first deploy finishes, and later pushes move the pull-request URL to the newest deploy.
- A Netlify deploy permalink has the form <deploy ID>--<site>.netlify.app and never changes, even after redeploys, so it is stable evidence of one exact build.
- Netlify Deploy Previews can be disabled or re-enabled under Project configuration, Developer settings, Continuous deployment, Branches and deploy contexts.
- With Netlify deploy notifications enabled, Netlify comments on the pull request with the preview link once it is ready, and a status on the request updates as the deploy progresses.
- The Netlify Drawer on a Deploy Preview supports comments, screenshots, video and mobile responsiveness testing for reviewer feedback.
- A Netlify pull request description can set the preview's entry page by writing @netlify followed by a relative path, then pushing a new or empty commit.
- Netlify adds an X-Robots-Tag: noindex header to Deploy Previews; password protection or private project visibility keeps them out of search indexes more firmly.
- Netlify environment variables can take a different value in the Deploy Previews context than in production.
- Netlify pull requests from forks by authors outside the team follow the project's untrusted deploys policy.

## How to apply it here
- Record the deploy permalink, not the moving pull-request URL, as milestone evidence, because the permalink always shows the build that was checked.
- Make "preview reviewed" a release-checklist item before merging to the production branch.
