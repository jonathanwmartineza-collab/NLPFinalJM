# OWASP HTTP security response headers: recommended values

- Source: HTTP Headers - OWASP Cheat Sheet Series — https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html (accessed 2026-11-30)
- Publisher: OWASP Foundation (OWASP Cheat Sheet Series)
- Licence: CC BY-SA 4.0 · Copy in repo: link only

Why this matters for security-engineer: a static site's main security controls are its response headers. This cheat sheet gives a concrete value for each header and lists the ones to drop.

## Key facts
- OWASP recommends Strict-Transport-Security with max-age=63072000 (two years), includeSubDomains and preload, and warns that a long max-age plus certificate problems can lock out legitimate users.
- OWASP recommends X-Content-Type-Options: nosniff to block MIME sniffing, which only works if every response sends a correct Content-Type.
- OWASP recommends Referrer-Policy: strict-origin-when-cross-origin, set explicitly rather than relying on browser defaults.
- OWASP recommends X-Frame-Options: DENY against clickjacking, but prefers the CSP frame-ancestors directive, which obsoletes X-Frame-Options in supporting browsers.
- OWASP says not to rely on X-XSS-Protection; a CSP that disables inline JavaScript replaces it, and the old XSS filter could create XSS in otherwise safe sites (example value 0).
- OWASP recommends Content-Type: text/html; charset=UTF-8 for HTML pages, because a wrong type can let a resource be interpreted as HTML.
- OWASP recommends Permissions-Policy such as geolocation=(), camera=(), microphone=() to switch off unused browser features; Permissions-Policy replaces Feature-Policy.
- OWASP recommends Cross-Origin-Opener-Policy: same-origin, Cross-Origin-Embedder-Policy: require-corp and Cross-Origin-Resource-Policy: same-site; COEP require-corp can break cross-origin resources that do not opt in via CORP or CORS.
- OWASP says Access-Control-Allow-Origin should name specific origins rather than *, and Access-Control-Allow-Credentials: true must only be sent with an allowlisted origin plus Vary: Origin.
- OWASP says to use Cache-Control: no-store for sensitive responses; no-cache still allows the response to be stored.
- OWASP says Expect-CT and Public-Key-Pins (HPKP) should not be used and should be removed; Certificate Transparency and CAA DNS records are the suggested replacements for pinning.
- OWASP advises removing X-Powered-By and setting Server to a non-informative value, while noting attackers can still fingerprint the stack other ways.
- OWASP names Mozilla Observatory and SmartScanner as tools for checking security headers.

## How to apply it here
- On a Netlify static site, set these headers once for all paths in the headers configuration and verify them on the live URL with a header check.
- Check COEP/COOP against any cross-origin model or script downloads before enabling require-corp, since it can block resources that send no CORP header.
- HSTS preload is hard to undo; add preload only when every subdomain serves HTTPS.
