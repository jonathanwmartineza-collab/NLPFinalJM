# OWASP Authentication: login, lockout and error-message rules

- Source: Authentication - OWASP Cheat Sheet Series — https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html (accessed 2026-11-30)
- Publisher: OWASP Foundation (OWASP Cheat Sheet Series)
- Licence: CC BY-SA 4.0 · Copy in repo: link only

Why this matters for security-engineer: visitors ask the agent to check a password-protected website. This cheat sheet gives the concrete rules a login, signup and password-change flow is judged against.

## Key facts
- The OWASP Authentication Cheat Sheet treats passwords under 15 characters as weak without MFA, and under 8 characters as weak with MFA; the maximum allowed length should be at least 64 characters to allow passphrases.
- OWASP says to allow all characters in passwords, including Unicode and whitespace, to impose no composition rules, and never to silently truncate a password.
- OWASP says not to force periodic password changes; rotate credentials only when a leak is suspected or confirmed, or when authenticator technology changes.
- OWASP recommends blocking common and previously breached passwords, for example by querying the Pwned Passwords API or hosting its downloaded database.
- OWASP's login error advice is one generic message for wrong ID, wrong password, missing account and locked account, for example "Login failed; Invalid user ID or password."
- User enumeration can leak through timing and status codes as well as text: OWASP says to run the same processing for every login case and avoid different codes such as 200 versus 403.
- OWASP says account lockout should count failures per account, not per IP address, and users should be able to unlock through password recovery so attackers cannot lock others out.
- OWASP describes exponential lockout starting around one second and doubling after each failure.
- OWASP calls MFA the best defence against brute force, credential stuffing and password spraying, citing analysis that MFA would have stopped 99.9% of account compromises.
- OWASP treats CAPTCHA as defence in depth rather than prevention, and suggests requiring CAPTCHA only after a few failed attempts.
- OWASP says changing a password must require an active session and the current password; changing email or other sensitive details should also require re-authentication.
- OWASP says security questions must not be used for authentication or re-authentication.
- OWASP requires TLS on the login page and all authenticated pages, and says password comparison must be constant-time with a maximum input length.
- For federated login with OpenID Connect, OWASP says to validate iss, aud, signature and exp, and to link accounts by iss plus sub, never by email alone.

## How to apply it here
- A password prompt implemented only in front-end JavaScript on a static site protects nothing: the check and any secret ship to the browser. Use the host's server-side protection instead.
- When reviewing a login, test the generic error, lockout per account, timing and the change-password flow, and record each as pass/fail with evidence.
