# robots.txt rules as standardised in RFC 9309

- Source: RFC 9309: Robots Exclusion Protocol — https://www.rfc-editor.org/rfc/rfc9309 (accessed 2026-11-30)
- Publisher: IETF (RFC Editor), Standards Track, September 2022
- Licence: proprietary (publisher's terms: IETF Trust Legal Provisions under BCP 78; code components Revised BSD) · Copy in repo: link only

Why this matters for performance-seo-engineer: the agent writes robots.txt files to steer crawlers. RFC 9309 is the standard that says how crawlers must read that file, including what happens on errors.

## Key facts
- RFC 9309, the Robots Exclusion Protocol, is an IETF Proposed Standard published in September 2022 that formalises the 1994 robots.txt protocol and adds error-handling and caching rules.
- Under RFC 9309 the rules must live in a file named /robots.txt at the top-level path of the site, encoded in UTF-8 with the text/plain media type.
- A robots.txt group starts with one or more user-agent lines followed by allow and disallow rules, and ends at the next user-agent line or the end of the file.
- User-agent matching in robots.txt is case-insensitive; if no group matches a crawler, it uses the "*" group, and if there is none, no rules apply.
- robots.txt path matching is case-sensitive and starts at the first character of the path.
- When several robots.txt rules match, the most specific rule (the one with the most octets) wins; when an allow and a disallow rule are equally specific, allow should win.
- If no robots.txt rule matches a URL, access is allowed, and the /robots.txt file itself is always implicitly allowed.
- In robots.txt patterns, "*" matches zero or more of any character, "$" marks the end of the pattern and "#" starts a comment.
- Crawlers should follow at least five consecutive redirects when fetching robots.txt; beyond that they may treat the file as unavailable.
- If robots.txt returns a 4xx status (unavailable), crawlers may access any resource on the site.
- If robots.txt is unreachable because of a 5xx status or network error, crawlers must assume complete disallow; after a long period, 30 days in the RFC's example, they may treat it as unavailable or keep a cached copy.
- Crawlers should not use a cached robots.txt for more than 24 hours unless the file is unreachable.
- robots.txt is not access authorization or a security control: listing a path in robots.txt makes it publicly discoverable.
- Other records such as Sitemap lines may appear in robots.txt and must not end a group.

## How to apply it here
- Make sure /robots.txt returns 200 with text/plain; a 5xx error on that file can stop crawling of the whole site.
- Never use robots.txt to hide private pages; use authentication, and use noindex for pages that may be crawled but should not appear in search.
- Add a Sitemap line pointing to the full sitemap URL so crawlers find it.
