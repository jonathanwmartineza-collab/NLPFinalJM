# Netlify custom headers: syntax, matching and what they cannot do

- Source: Custom headers — https://docs.netlify.com/manage/routing/headers/ (accessed 2026-11-30)
- Publisher: Netlify
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for devops-engineer: security headers (CSP, X-Frame-Options) and cache headers on a Netlify site come from these rules, and several common surprises (headers missing on function responses, headers not scoped per branch) are explained here.

## Key facts
- Netlify custom headers can be set in a plain text _headers file saved in the publish directory, or in [[headers]] tables in netlify.toml; the netlify.toml form also supports headers for proxy redirects.
- In a Netlify _headers file, path lines are unindented, header lines are indented under the path, lines starting with # are comments, and header field names are case insensitive.
- In netlify.toml, each Netlify header rule is a [[headers]] entry with a for key holding the path and a [headers.values] table holding header names and values.
- Netlify header paths accept a wildcard * that matches any character anywhere in a segment, and a :placeholder that must start a segment and matches anything except a slash; the two cannot share one path segment.
- Netlify multi-value headers are written by repeating the field name on separate lines in _headers, or as a multiline string in netlify.toml, and Netlify joins them into one comma-separated header.
- Netlify ignores custom values for 15 server-controlled headers, including Content-Length, Content-Encoding, Date, Server, Location, Transfer-Encoding and Set-Cookie; a Location header should be done with a redirect instead.
- Netlify custom headers apply only to static files served from Netlify's own store; they are not added to proxied content or to responses from Serverless Functions, Edge Functions or server-side rendered pages, which must set their own headers.
- Netlify headers declared in _headers or netlify.toml are global for all builds and cannot be scoped to a branch or deploy context directly.
- Netlify's documented workaround for per-branch headers is to keep header files in a custom folder and copy the right one to the publish directory as _headers in that context's build command.
- If a build command or site generator is used, the Netlify _headers file must end up in the deployed folder; Jekyll may need an include setting because it skips files starting with an underscore.
- Because netlify.app is on the Public Suffix List, cookies cannot be shared across subdomains of netlify.app; that needs a custom domain.
- Netlify basic authentication through custom headers, for password-protecting paths, is available on Pro and Enterprise plans only.

## How to apply it here
- Put security headers such as Content-Security-Policy and X-Frame-Options in one [[headers]] block for "/*" and avoid a second rule that sets the same header on the same path.
- If a site later adds a Netlify Function, set security and cache headers in the function's response, because netlify.toml headers will not reach it.
- After a deploy, verify headers with a real request (for example curl -I on the live URL) rather than trusting the config file.
