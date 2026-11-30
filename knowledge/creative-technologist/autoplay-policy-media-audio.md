# Autoplay rules for game sound, music and video

- Source: Autoplay guide for media and Web Audio APIs - Media | MDN — https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay (accessed 2026-11-30)
- Publisher: Mozilla (MDN Web Docs)
- Licence: CC-BY-SA-2.5 (prose; code samples CC0-1.0) · Copy in repo: link only

Why this matters for creative-technologist: browser games, interactive pieces and background videos often stay silent or throw errors because of autoplay blocking; knowing exactly when sound is allowed avoids broken first impressions.

## Key facts
- Autoplay means any media playback that starts without the user asking, including the HTML autoplay attribute and a script calling play() outside a user input handler.
- Autoplay blocking applies to the HTML audio and video elements and to the Web Audio API.
- Autoplay blocking does not apply to inaudible media: a video with no audio track, or with a muted audio track, may autoplay.
- Browsers generally allow autoplay with sound only if the audio is muted or at volume 0, the user has interacted with the site (click, tap, key press), the site is allowlisted, or an iframe was granted the autoplay Permissions Policy.
- Navigator.getAutoplayPolicy("mediaelement") or getAutoplayPolicy("audiocontext") returns "allowed", "allowed-muted" or "disallowed", and it can also test one specific element or audio context.
- There is no event that signals autoplay success or failure, and no notification when the autoplay policy changes, so MDN recommends checking the policy by type when the page loads.
- HTMLMediaElement play() returns a Promise that rejects when playback cannot start; an error named NotAllowedError means autoplay was denied and a play button should be shown.
- In the Web Audio API, calling start() on a source node outside a user input event is subject to the same autoplay rules.
- The Permissions-Policy autoplay directive defaults to self; an empty allowlist () disables autoplay, * allows all origins, and an iframe can opt in with allow="autoplay".
- A muted background video should use the muted and playsinline attributes, because playsinline is required for autoplay in Safari.
- MDN recommends the autoplay attribute over scripted play() where possible, because browser autoplay preferences support the attribute more widely.
- Firefox's media.block-autoplay-until-in-foreground preference (default true) stops autoplay in a background tab until the tab is brought to the foreground.
- Firefox's media.autoplay.block-webaudio preference (default true) lets audio contexts play only after sticky user activation.

## How to apply it here
- Start a game behind a "Tap to play" or "Press any key" screen, and start or resume audio inside that handler.
- Catch NotAllowedError from play() and show a visible sound toggle instead of failing silently.
- For hero or background videos, ship them muted with playsinline, or with no audio track at all.
