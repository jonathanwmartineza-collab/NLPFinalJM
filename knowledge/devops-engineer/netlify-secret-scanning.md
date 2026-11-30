# Netlify secret scanning and smart detection

- Source: Secret scanning — https://docs.netlify.com/manage/security/secret-scanning/ (accessed 2026-11-30)
- Publisher: Netlify
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for devops-engineer: a deploy that suddenly fails with a "secret detected" message is caused by Netlify's secret scanning; knowing what it scans and how to safelist a false positive avoids switching the protection off.

## Key facts
- Netlify Secrets Controller combines marking environment variables as secret, secret scanning for marked variables, an environment variable secrets policy, and smart detection.
- Netlify secret scanning starts automatically for any environment variable marked as a secret in the Netlify UI, CLI or API.
- Netlify smart detection scans repository code and build output for potential secrets without any manual configuration or marked variables.
- When Netlify secret scanning finds a potential secret, the build fails automatically to prevent the secret being exposed, and the deploy log shows where the value was found.
- To clear a Netlify secret-scanning failure, remove the value from the location named in the deploy log and redeploy; the detection should not appear on the next deploy.
- The Netlify variable SECRETS_SCAN_SMART_DETECTION_OMIT_VALUES takes a comma-separated safelist of strings that smart detection should not flag, which is the recommended fix for false positives.
- Setting the Netlify variable SECRETS_SCAN_SMART_DETECTION_ENABLED to false disables smart detection only, while scanning of variables marked as secret keeps running.
- Setting the Netlify variable SECRETS_SCAN_ENABLED to false disables all secret scanning, including marked secrets, and Netlify advises against it.
- Netlify smart detection is available on Personal, Pro and Enterprise plans.
- After changing a Netlify secret-scanning variable, a new deploy must be triggered (Deploys, Trigger deploy, Deploy project) for the change to take effect.

## How to apply it here
- Treat a secret-scanning failure as a real leak until proven otherwise: if a key reached the build output, it would have been public on the site, so rotate the key as well as removing it.
- Safelist a specific false-positive string with SECRETS_SCAN_SMART_DETECTION_OMIT_VALUES rather than disabling smart detection or all scanning.
- A static site that ships only public files should hold no secrets at all; a detection there usually means something was copied into the publish folder by mistake.
