# Web Audio API best practices for games and interactive pieces

- Source: Web Audio API best practices - Web APIs | MDN — https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Best_practices (accessed 2026-11-30)
- Publisher: Mozilla (MDN Web Docs)
- Licence: CC-BY-SA-2.5 (prose; code samples CC0-1.0) · Copy in repo: link only

Why this matters for creative-technologist: sound effects, music and audio-reactive visuals all run on the Web Audio API; this page covers how to load sound, start the context legally, give users control and schedule parameter changes.

## Key facts
- The Web Audio API has four main ways to get sound: an HTMLMediaElement (audio or video element), a fetched file decoded into a buffer, live input from camera or microphone, or sound generated in code.
- Web Audio media elements stream out of the box and suit full-length music tracks, while decoded buffers suit short sample-like sounds and give more precise control.
- Web Audio microphone or camera input comes through the Media Capture and Streams API and a MediaStreamAudioSourceNode, useful for recording, analysis and WebRTC.
- Web Audio can generate sound with an OscillatorNode or by filling a buffer with your own sample data.
- The Web Audio autoplay rule of thumb is "Create or resume context from inside a user gesture", where a user gesture normally means a click event.
- An AudioContext has a state of suspended, running or closed; a context created inside a click handler should start as running.
- An AudioContext created outside a user gesture starts suspended and must be started later with resume() inside a user interaction; an OfflineAudioContext is started with startRendering().
- MDN advises giving users control over any sound: play/stop plus volume and mute controls, using accessible buttons, checkboxes and range inputs with clear labels.
- An audio on/off button can use the ARIA role="switch" so assistive technology knows it toggles sound.
- Web Audio AudioParam values can be set directly (for example gainNode.gain.value = 0.5) or with scheduling methods such as setValueAtTime.
- Web Audio AudioParam scheduling methods take precedence over direct value assignment, even if the direct assignment comes later in the code.
- MDN recommends AudioParam scheduling methods whenever timing matters; the value property is fine when no scheduling is needed.
- For cross-browser gaps MDN names the standardized-audio-context package, howler.js as a general-purpose library, and tone.js for synths, effects and musical scheduling.

## How to apply it here
- Create one AudioContext at load, then resume() it in the first "Start" click or key press.
- Decode short sound effects into buffers once at load; stream long music through a media element.
- Route effects through gain nodes and expose a remembered mute toggle with role="switch".
- Use setValueAtTime or ramps for fades and ducking so changes land on the audio clock.
