# HTTP 429 Too Many Requests and other RFC 6585 status codes

- Source: RFC 6585: Additional HTTP Status Codes — https://www.rfc-editor.org/rfc/rfc6585.html (accessed 2026-11-30)
- Publisher: IETF (RFC Editor)
- Licence: IETF Trust Legal Provisions under BCP 78 (code components under the Simplified BSD License) · Copy in repo: link only

Why this matters for backend-engineer: rate-limited endpoints, contact forms and login gates need the right status code and headers when a client is throttled or a request is too big; RFC 6585 is the standard that defines 429, 428, 431 and 511.

## Key facts
- RFC 6585 (April 2012, IETF Standards Track) adds four HTTP status codes: 428 Precondition Required, 429 Too Many Requests, 431 Request Header Fields Too Large and 511 Network Authentication Required.
- RFC 6585 status codes are optional for servers; a client that does not recognise a code treats it as the generic code of its class, so an unknown 4xx is handled like 400.
- HTTP 429 Too Many Requests means the user sent too many requests in a given amount of time, which RFC 6585 calls "rate limiting".
- A 429 response should include details explaining the condition and may include a Retry-After header saying how long to wait before a new request; the RFC example uses Retry-After: 3600 (seconds).
- RFC 6585 does not define how a server identifies the user or counts requests for 429; counting can be per resource, across the whole server or across a set of servers, and the user can be identified by credentials or a cookie.
- Responses with status 428, 429, 431 or 511 must not be stored by a cache.
- RFC 6585 security note on 429: answering every request of an attacker with a 429 still costs resources, so a server under attack may simply drop connections instead of sending 429.
- HTTP 428 Precondition Required tells the client the request must be conditional (for example with If-Match) to avoid the "lost update" problem when two clients edit the same resource.
- A 428 response should explain how to resubmit the request successfully, for example by telling the client to use If-Match.
- HTTP 431 Request Header Fields Too Large is used when all header fields together, or a single header field, are too large; when one field is at fault the response should name that field.
- HTTP 511 Network Authentication Required is for intercepting proxies such as captive portals, and origin servers should not generate 511.
- A 511 response should link to a page where the user can log in, and should not contain the login form itself.

## How to apply it here
- Return 429 with a short JSON error and a Retry-After value in seconds when a function throttles a caller, and never let a CDN cache it.
- Use 428 plus an ETag and If-Match flow when two people can edit the same record, instead of silently overwriting.
- Never return 511 from an app endpoint; use 401 or 403 for app sign-in problems.
- Remember that 429 is a courtesy: for floods, platform-level blocking is cheaper than computing a reply.
