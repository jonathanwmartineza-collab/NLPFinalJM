# Session cookies: Set-Cookie attributes and cookie prefixes

- Source: Set-Cookie header - HTTP | MDN — https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie (accessed 2026-11-30)
- Publisher: Mozilla (MDN Web Docs)
- Licence: CC-BY-SA-2.5 (prose; code samples CC0-1.0) · Copy in repo: link only

Why this matters for backend-engineer: password gates and logins keep the session in a cookie; choosing HttpOnly, Secure, SameSite, Path and a __Host- prefix correctly is what stops session theft and cross-site request forgery.

## Key facts
- The Set-Cookie response header sends a cookie from the server to the browser; to set several cookies, send several Set-Cookie headers in one response.
- Set-Cookie is a forbidden response header name in the Fetch spec, so front-end JavaScript can never read Set-Cookie from a response.
- For a CORS fetch or XMLHttpRequest, the browser ignores Set-Cookie in the response unless the request was made with credentials.
- The HttpOnly cookie attribute stops JavaScript (for example document.cookie) from reading the cookie, which reduces the damage of cross-site scripting; the cookie is still sent with fetch requests.
- The Secure cookie attribute means the cookie is only sent over https (localhost excepted), and an http page cannot set a Secure cookie.
- MDN warns that the Secure attribute alone does not protect a cookie's contents: without HttpOnly, JavaScript can still read it.
- SameSite=Strict sends the cookie only on requests from the same site that set it; SameSite=Lax also allows cross-site top-level navigations that use a safe method such as GET, but not POST, PUT or DELETE.
- SameSite=None sends the cookie on cross-site requests too and requires the Secure attribute.
- Some browsers default to SameSite=Lax when no SameSite is given (Chrome since version 80), and that default Lax still allows POST within two minutes of the cookie being set.
- Max-Age gives the cookie lifetime in seconds, and a zero or negative Max-Age deletes the cookie immediately; if both Expires and Max-Age are set, Max-Age wins.
- A cookie with neither Expires nor Max-Age is a session cookie, but browser session-restore features can keep session cookies alive after a restart.
- Omitting the Domain attribute makes a host-only cookie, which is stricter than setting Domain, because a set Domain always includes all subdomains; a public suffix such as com cannot be a cookie Domain.
- The Path cookie attribute only controls which URLs receive the cookie; MDN states Path is not a security measure.
- A cookie named with the __Host- prefix must be Secure, set from HTTPS, have Path=/ and no Domain, which binds it to the exact host.
- A cookie named with the __Secure- prefix must be set with Secure from an HTTPS page; the newer __Http- and __Host-Http- prefixes also require HttpOnly.

## How to apply it here
- For a session or password-gate cookie use a name like __Host-session with HttpOnly, Secure, SameSite=Lax, Path=/ and a Max-Age matching the session length.
- To log out, send the same cookie with Max-Age=0.
- Never put the secret itself in the cookie; store a signed or random session token instead.
