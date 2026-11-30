# Netlify environment variables: scopes, deploy contexts and limits

- Source: Environment variables overview — https://docs.netlify.com/build/environment-variables/overview/ (accessed 2026-11-30)
- Publisher: Netlify
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for devops-engineer: visitors ask how to keep an API key secret on Netlify and why a variable is missing in a build or a function; the answer depends on where the variable was set, its scope and its deploy context.

## Key facts
- Netlify environment variables come in two types: shared environment variables apply to every site in a team, and site environment variables apply to one site and can override a shared variable with the same key.
- A Netlify environment variable has a key, a scope and one or more contextual values; by default it is available to all scopes and has the same value in every deploy context.
- Netlify lets a variable be marked "Contains secret values" for extra access restrictions through the Secrets Controller, intended for credentials such as passwords and API keys.
- Netlify environment variables set in netlify.toml are stored in the repository, cannot be shared variables, cannot be given scopes, and are not available to Functions, Edge Functions or Netlify Server; only variables set in the UI, CLI or API reach functions.
- Netlify recommends setting environment variables through the UI, CLI or API rather than netlify.toml so that sensitive values stay out of the repository; changes made in the UI, CLI and API are recorded in the team audit log.
- Netlify deploy contexts for a variable value are Production, Deploy Previews, Branch deploys, Preview server and Local development (Netlify CLI); Local development values cannot be marked as secret.
- A Netlify Branch value can target one branch such as staging, or use a trailing wildcard such as release/* to match every branch with that prefix.
- Netlify environment variable scopes are Builds, Functions, Runtime (forms and signed proxy redirects) and Post processing (snippet injection); choosing scopes is available on Pro and Enterprise plans only.
- The Netlify Functions scope covers Functions, Edge Functions, Netlify Server and On-demand Builders and is the scope for API keys and tokens that code needs at run time.
- Netlify precedence rule: a variable set in netlify.toml overrides a UI, CLI or API variable with the same key, and a site variable beats a shared variable only for the scopes and contexts it has values for.
- Netlify environment variable keys may contain only letters, digits and underscores and must start with a letter, so KEY1 is valid while 1KEY and _KEY1 are not.
- Netlify environment variable keys can be up to 255 characters and values up to 5,000 characters; values used by functions must also fit AWS Lambda's environment limits.
- Netlify reserves the keys of its read-only build and function variables, so those variables cannot be overridden; only Team Owners can read and edit shared variable values.
- Netlify offers an untrusted deploys policy that controls how deploys from forks are handled for sites connected to public repositories.

## How to apply it here
- For a secret API key, set it in the Netlify UI or CLI, mark it as containing secret values, and (on Pro or above) limit it to the Functions scope; never put it in netlify.toml or a public-prefixed client variable.
- A static site with no functions, like an in-browser WebLLM site, should need no secret variables at all; keep build-only settings such as a language version in netlify.toml.
- When a variable seems missing, check in this order: where it was set, its scope, the deploy context of the failing deploy, and whether netlify.toml overrides it.
