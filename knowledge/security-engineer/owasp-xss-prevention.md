# OWASP XSS Prevention: encoding, safe sinks and framework escape hatches

- Source: Cross Site Scripting Prevention - OWASP Cheat Sheet Series — https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html (accessed 2026-11-30)
- Publisher: OWASP Foundation (OWASP Cheat Sheet Series)
- Licence: CC BY-SA 4.0 · Copy in repo: link only

Why this matters for security-engineer: chat apps display text that came from users and from models. This cheat sheet says which DOM APIs are safe for that text and which React features bypass its protection.

## Key facts
- The OWASP XSS Prevention Cheat Sheet says frameworks reduce XSS through auto-escaping, but escape hatches bypass it; React's dangerouslySetInnerHTML and Angular's bypassSecurityTrustAs functions are named examples.
- OWASP notes React 19 blocks javascript: URLs in src and href, but says this does not replace application-specific URL validation.
- OWASP lists textContent, insertAdjacentText, className, value, document.createTextNode and setAttribute with a fixed attribute name as safe sinks for untrusted text.
- OWASP calls innerHTML an unsafe sink that should be removed where possible; if innerHTML is unavoidable, its input should go through DOMPurify.sanitize first.
- OWASP recommends DOMPurify for HTML sanitisation, and says content must not be modified after sanitising and the sanitiser must be patched regularly.
- OWASP HTML entity encoding converts the five characters ampersand, less-than, greater-than, double quote and single quote into entities.
- OWASP says HTML attribute values must always be quoted, and encoding does not make event-handler attributes safe; attach handlers with addEventListener instead.
- OWASP says untrusted data must never be placed directly inside script or style blocks, HTML comments, attribute or tag names, or passed to eval, setTimeout or setInterval.
- For URLs, OWASP says to percent-encode parameter values with encodeURIComponent, then attribute-encode the URL when placing it in href or src.
- For CSS, OWASP says not to interpolate untrusted data; use element.style.setProperty with a fixed property name and an allowlisted value.
- OWASP says JSON responses should be served with Content-Type application/json, not text/html.
- OWASP treats Content Security Policy as defence in depth and lists sole reliance on CSP as an anti-pattern; Trusted Types can be enforced with require-trusted-types-for 'script'.
- OWASP says web application firewalls cannot reliably stop all XSS, especially DOM-based XSS, and do not replace encoding, safe DOM APIs or sanitisation.

## How to apply it here
- Render model answers as React text or through a Markdown renderer that escapes raw HTML; any path to dangerouslySetInnerHTML needs DOMPurify and a review.
- Validate link schemes in model-generated Markdown to http and https before rendering, since a model can be prompted to emit javascript: links.
