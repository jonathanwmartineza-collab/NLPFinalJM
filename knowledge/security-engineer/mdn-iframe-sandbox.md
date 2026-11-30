# Sandboxing generated code with the iframe sandbox attribute

- Source: <iframe>: The Inline Frame element - HTML | MDN — https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe (accessed 2026-11-30)
- Publisher: Mozilla (MDN Web Docs)
- Licence: Creative Commons licence as stated by MDN (version not shown on page) · Copy in repo: link only

Why this matters for security-engineer: AI-generated HTML previews must run where they cannot touch the host page, its storage or its users. The iframe sandbox attribute is the browser's built-in way to do that.

## Key facts
- An iframe with an empty sandbox attribute applies every restriction: scripts, form submission, popups, top navigation and same-origin access are all blocked.
- Each sandbox token lifts one restriction; for example allow-scripts permits scripts, allow-forms permits form submission and allow-popups permits window.open and target blank links.
- Without the allow-same-origin token, sandboxed iframe content gets an opaque origin that always fails the same-origin policy, which blocks access to cookies and storage of the real origin.
- MDN strongly discourages combining allow-scripts with allow-same-origin for same-origin content, because the embedded document can then remove its own sandbox attribute.
- The allow-scripts sandbox token does not permit popups; popups need the separate allow-popups token.
- The allow-popups-to-escape-sandbox token lets windows opened from the frame run unsandboxed; without that token, popups and redirects inherit the sandbox restrictions.
- MDN warns a sandbox fails if the untrusted content is shown outside the frame, for example opened in a new tab, and advises serving untrusted content from a separate origin.
- The iframe srcdoc attribute holds inline HTML that overrides src; MDN says srcdoc combined with sandbox can safely display user-generated content and block script injection.
- Content in an iframe srcdoc has the location about:srcdoc, and its relative URLs resolve against the embedding page's URL.
- The iframe allow attribute sets a Permissions Policy for the frame, such as camera or microphone, and adds restriction on top of the Permissions-Policy header rather than replacing it.
- The iframe credentialless attribute loads content in an ephemeral context with no access to the origin's network, cookies or storage, and can relax COEP for third-party embeds.
- The default iframe referrerpolicy is strict-origin-when-cross-origin; unsafe-url leaks paths from HTTPS pages to insecure origins.
- Cross-origin iframe scripts cannot read most properties of the parent window; MDN points to Window.postMessage for communication across origins.
- MDN says every iframe needs a title attribute that describes its content, for screen reader users.

## How to apply it here
- Render generated app previews with sandbox="allow-scripts" and no allow-same-origin, via srcdoc, and talk to them only through postMessage with an origin check.
- Add a CSP inside or around the preview so generated code cannot make network requests it does not need.
