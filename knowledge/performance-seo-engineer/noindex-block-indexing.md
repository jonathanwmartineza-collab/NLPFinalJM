# Keeping pages out of Google Search with noindex

- Source: Block Search indexing with noindex — https://developers.google.com/search/docs/crawling-indexing/block-indexing (accessed 2026-11-30)
- Publisher: Google (Google Search Central)
- Licence: CC-BY-4.0 (code samples Apache-2.0), stated in the page footer · Copy in repo: link only

Why this matters for performance-seo-engineer: the agent is asked when pages must "stay out of search", such as previews, staging sites or private tools. noindex is the right switch, and it is often confused with robots.txt.

## Key facts
- A noindex rule, set in a robots meta tag or an HTTP response header, stops search engines that support it, including Google, from indexing a page.
- When Googlebot reads a noindex rule it drops the page from Google Search results completely, even if other sites link to that page.
- A page with noindex must not be blocked by robots.txt: if crawling is blocked, Googlebot never sees the noindex rule and the page can still appear in results through links.
- Google does not support a noindex rule written inside the robots.txt file.
- The noindex meta tag for all supporting search engines is a meta element with name="robots" and content="noindex" placed in the head.
- To target only Google, the noindex meta tag uses name="googlebot" instead of name="robots".
- The X-Robots-Tag HTTP response header with the value noindex (or none) has the same effect and also works for non-HTML files such as PDFs, images and videos.
- noindex can be combined with other rules in one tag, for example content="noindex, nofollow".
- Other search engines may interpret noindex differently, so a page with noindex may still appear in their results.
- Googlebot must recrawl a page to see a new noindex rule; depending on the page's importance this can take months, and the URL Inspection tool can request a recrawl.
- The URL Inspection tool shows the HTML Googlebot received, and Search Console's Page Indexing report lists pages where Googlebot found a noindex rule.
- noindex works page by page, which makes it useful when you cannot edit files at the server root.

## How to apply it here
- For a preview or staging deploy, send X-Robots-Tag: noindex as a header on that deploy only, and make sure the production site does not inherit it.
- Do not combine noindex with a robots.txt disallow for the same URL; leave the URL crawlable so the rule can be read.
- Before launch, check the production page source and headers for a stray noindex left over from development.
