# Vite environment variables: what reaches the browser bundle

- Source: Env Variables and Modes | Vite — https://vite.dev/guide/env-and-mode (accessed 2026-11-30)
- Publisher: Vite project (VoidZero Inc. and Vite contributors)
- Licence: unconfirmed (page shows copyright notice only) · Copy in repo: link only

Why this matters for security-engineer: the most common question is whether an API key can live in a React app. Vite's own guide answers it: anything exposed to client code is bundled into the shipped JavaScript.

## Key facts
- Vite exposes only environment variables prefixed with VITE_ to client-side code through import.meta.env; an unprefixed variable such as DB_PASSWORD is not exposed.
- The Vite guide warns that VITE_ variables must not hold sensitive data such as API keys, because their values are bundled into the source code at build time.
- For production secrets, the Vite guide recommends a backend server or serverless or edge functions instead of client-side variables.
- The Vite envPrefix option changes the prefix that marks a variable as client-visible; widening it widens what leaks into the bundle.
- Vite loads .env files in order .env, .env.local, .env.[mode] and .env.[mode].local, with mode-specific files overriding generic ones.
- Variables already set in the process environment when Vite starts have the highest priority and are not overwritten by any .env file.
- The Vite guide advises adding *.local to .gitignore, because .env.local and .env.[mode].local files can contain sensitive values.
- Vite environment variables are always strings, so booleans and numbers must be converted in code before use.
- Vite built-in constants are import.meta.env.MODE, BASE_URL, PROD, DEV and SSR; DEV is always the opposite of PROD.
- In Vite, NODE_ENV and mode are separate: vite build --mode development still sets NODE_ENV to production.
- Vite .env files load at startup, so the dev server must be restarted after a .env change.
- Vite can insert any import.meta.env value into HTML with the %CONST_NAME% syntax, which means a VITE_ value can also appear in index.html.
- Custom VITE_ variables are typed by extending the ImportMetaEnv interface in a vite-env.d.ts file that must contain no import statements.

## How to apply it here
- Calling a paid model API straight from a Vite/React page is unsafe: the key ends up in the built files that every visitor downloads.
- Grep the built dist folder, not only the source, for key patterns and VITE_ names before each release.
- A fully static on-device AI site needs no keys at all; keep it that way and route any future keyed call through a server-side function.
