# Netlify redirect options: status codes, splats, placeholders and shadowing

- Source: Redirect options — https://docs.netlify.com/manage/routing/redirects/redirect-options/ (accessed 2026-11-30)
- Publisher: Netlify
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for devops-engineer: most "my redirect does nothing" or "my redirect loops" questions come down to rule order, shadowing by a real file, or trailing-slash normalisation, all of which this page defines.

## Key facts
- A Netlify redirect rule with no status code uses 301, a permanent redirect that changes the address shown in the browser.
- A Netlify 302 rule is a temporary redirect; Netlify says to use 302 because status 307 is currently unsupported.
- A Netlify 200 rule is a rewrite or proxy: the response content changes but the URL in the browser stays the same.
- A Netlify 404 rule serves a custom page while keeping the requested URL, and a 404.html file at the site root is shown automatically for any path that matches no static file, with no rule needed.
- Netlify shadowing: a redirect rule is skipped when a real file matches the requested path, unless the rule is forced with ! after the status in _redirects or force = true in netlify.toml.
- Netlify splats: an asterisk at the end of a path matches everything after it, and :splat in the target inserts the matched text; an asterisk in the middle of a segment, such as /jobs/*.html, is not allowed.
- Netlify redirect rules are processed in order and the first matching rule wins, so specific rules must be listed before general splat rules; paths cannot be excluded from a splat.
- Netlify placeholders such as :year match one path segment, or a final segment including its file extension, and can be reordered in the target path.
- Netlify query-parameter matching uses key=:placeholder after the path; a rule with only id matches only when the URL has just that parameter, and extra parameters prevent the match.
- Netlify automatically forwards the query string to the destination for 200, 301 and 302 redirects.
- The Netlify CDN normalises trailing slashes before rules run, so a redirect cannot add or remove a trailing slash, and trying to can cause an infinite loop; the Pretty URLs setting handles that instead.
- Netlify redirect rules apply to every domain on the site by default; a rule can name a full host to target one domain or protocol, and http and https need separate rules if SSL is not forced.
- Netlify country conditions use ISO 3166-1 alpha-2 codes separated by commas with no spaces, and language conditions read only the first language in the Accept-Language header.
- Netlify cookie conditions match when a named cookie exists, whatever its value, with cookie names case-insensitive and several names treated as OR.

## How to apply it here
- For a single-page app, a catch-all 200 rewrite to /index.html works because shadowing lets real files such as /assets/*.js and JSON data files be served first.
- If a data path like /nlp/ must show a specific page, add that specific rule above the catch-all rule.
- Use 302 rather than 301 while testing a redirect, because browsers cache 301 responses.
