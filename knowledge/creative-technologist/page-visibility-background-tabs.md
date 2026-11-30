# Page Visibility API: pausing work in hidden tabs

- Source: Page Visibility API - Web APIs | MDN — https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API (accessed 2026-11-30)
- Publisher: Mozilla (MDN Web Docs)
- Licence: CC-BY-SA-2.5 (prose; code samples CC0-1.0) · Copy in repo: link only

Why this matters for creative-technologist: games, music toys and generative pieces keep running when a visitor switches tabs; the Page Visibility API tells the page when to pause, and browsers throttle hidden tabs in ways a game loop must expect.

## Key facts
- The Page Visibility API reports whether a document is visible or hidden through events and properties, so a page can skip unneeded work while hidden; it has been Baseline widely available since July 2015.
- The Page Visibility API fires a visibilitychange event on the document when the user minimises the window, switches to another tab, or the content is entirely covered by another window.
- Document.hidden from the Page Visibility API is true when the page is considered hidden to the user, and false otherwise.
- Document.visibilityState from the Page Visibility API is either "visible" (in practice the foreground tab of a non-minimised window) or "hidden" (background tab, minimised window, or device screen off).
- Window blur and focus events are an imperfect substitute for the Page Visibility API: blur only means the window lost focus, not that the page is hidden to the user.
- An iframe has the same visibility state as its parent document, and hiding an iframe with CSS such as display none does not fire visibility events or change its state.
- Most browsers stop running requestAnimationFrame callbacks in background tabs and hidden iframes to save performance and battery life.
- Browsers throttle timers such as setTimeout in background tabs, using a time budget that regenerates at 10 ms per second in Firefox and Chrome; throttling starts after 30 seconds in Firefox and 10 seconds in Chrome.
- Background tabs that are playing audio count as foreground and are not throttled, so a game with music keeps its timers running when hidden unless the page pauses it.
- Background tabs with live WebSocket or WebRTC connections, and IndexedDB work, are exempt from timer throttling, so the Page Visibility API is the way to cut their cost while hidden.
- MDN's Page Visibility example remembers whether audio was playing when the page was hidden, pauses it, and resumes only if it had been playing, so it never starts sound the user had stopped.

## How to apply it here
- Listen for visibilitychange and show a pause screen in any game when document.hidden becomes true, rather than letting the next frame jump forward.
- Pause or suspend game music and Web Audio graphs on hide, because a tab playing audio is not throttled and keeps using battery.
- Resume audio on return only if it was playing before the page was hidden, mirroring MDN's example.
