# OWASP Session Management: session IDs, cookies and timeouts

- Source: Session Management - OWASP Cheat Sheet Series — https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html (accessed 2026-11-30)
- Publisher: OWASP Foundation (OWASP Cheat Sheet Series)
- Licence: CC BY-SA 4.0 · Copy in repo: link only

Why this matters for security-engineer: cookies, tokens and logout are where most login-protected sites go wrong. This cheat sheet gives exact entropy, cookie attributes and timeout ranges to check against.

## Key facts
- The OWASP Session Management Cheat Sheet requires session IDs with at least 64 bits of entropy from a CSPRNG; custom session ID generators should use at least 128 bits.
- OWASP says a session ID in hexadecimal needs at least 16 characters to carry 64 bits, and the value must be meaningless and contain no personal data.
- OWASP advises renaming default session cookie names such as PHPSESSID, JSESSIONID and ASP.NET_SessionId, because they reveal the server technology; a generic name such as id is suggested.
- OWASP says session cookies should set Secure (HTTPS only) and HttpOnly (no access from document.cookie); HttpOnly alone does not stop an XSS plus CSRF combination.
- OWASP prefers SameSite=Strict for session cookies, accepts Lax, and says SameSite=None must never be used without Secure.
- OWASP recommends leaving the cookie Domain attribute unset so the cookie goes only to the origin host; a broad Domain enables cross-subdomain attacks.
- OWASP recommends the __Host- cookie prefix for session IDs, which requires Secure, no Domain attribute and Path=/.
- OWASP says the session ID must be regenerated after any privilege change, including login, password change and switching to an admin role, to prevent session fixation.
- OWASP session idle timeouts: about 2 to 5 minutes for high-value applications and 15 to 30 minutes for low-risk ones; absolute timeout for a full office day is 4 to 8 hours.
- OWASP says session timeouts and logout must be enforced on the server; deleting a cookie alone does not invalidate a stolen session ID.
- OWASP says session IDs, tokens and JWTs must not be stored in localStorage or sessionStorage, because any script on the origin can read them after one XSS flaw.
- OWASP recommends Cache-Control: no-store on responses carrying session IDs, and Clear-Site-Data with cache, cookies and storage at logout.
- OWASP says to log a salted hash of the session ID rather than the raw session ID.

## How to apply it here
- For any app the studio builds with accounts, check cookie flags in the response headers and test that logout invalidates the session server-side by replaying the old cookie.
- Flag any design that keeps a bearer token in localStorage and suggest HttpOnly cookies or a backend-for-frontend instead.
