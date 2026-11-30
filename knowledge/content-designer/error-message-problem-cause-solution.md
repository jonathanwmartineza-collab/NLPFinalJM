# Error messages: problem, cause, solution (Microsoft guidelines)

- Source: Error Messages (Design basics) — https://learn.microsoft.com/en-us/windows/win32/uxguide/mess-error (accessed 2026-11-30)
- Publisher: Microsoft (Microsoft Learn, Windows desktop design guide)
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for content-designer: this guide has the most detailed word-level rules for error messages: when not to show one, the three parts of a good message, a list of words to replace and sentence templates. The page notes it was written for Windows 7, but its principles are general.

## Key facts
- Microsoft's error-message guidelines define a good error message as having three parts: the problem (what happened), the cause (why), and the solution (how the user can fix it).
- Microsoft lists eight qualities of a good error message: relevant, actionable, user-centred, brief, clear, specific, courteous and rare; frequent error messages are a sign of bad design.
- Microsoft's rule of thumb: draft the error message you might show, and show it only if people are likely to take an action or change their behaviour because of it.
- The best error message is none: Microsoft recommends preventing errors with constrained controls, good defaults that show the expected format, and automatic fixing of minor formatting problems.
- Microsoft says a disabled control with a non-obvious reason should stay enabled and show a helpful error instead, because a stuck user is worse than an error message.
- Microsoft word swaps for error messages: "problem" instead of "error" or "failure", "unable to" instead of "failed to", "incorrect" instead of "illegal", "invalid" or "bad", "stop" instead of "abort" or "kill", "serious" instead of "fatal" or "catastrophic".
- Microsoft reserves "please" for asking people to do something inconvenient, such as waiting, or when the software is to blame, and reserves "sorry" for serious problems such as data loss.
- Microsoft error messages use no exclamation marks and no all-caps words, because both read as shouting.
- Microsoft says vague messages such as "File not found", "Disk is full" or "Value out of range" should be replaced by messages that name the specific file, location or value.
- Microsoft advises a different error message for each detectable cause; a multi-cause message is only for when the cause cannot be determined, with solutions listed in order of likelihood.
- When the cause is unknown, Microsoft says to be honest ("An unknown error occurred") rather than guess.
- Microsoft main-instruction template examples: "[subject] can't [perform action] because [reason]", "There is not enough [resource] to [perform action]", and "The user name or password is incorrect".
- Microsoft keeps the supplemental instruction to about three sentences, avoids fix procedures longer than two or three steps, and says not to recommend contacting technical support because that option is always available.
- Microsoft error dialogs close with a "Close" button rather than "OK", because "OK" implies the problem is acceptable.

## How to apply it here
- Check each error a visitor shares for all three parts; most weak messages lack the solution.
- Use the word-swap list as a quick edit pass on technical error copy.
- Suggest preventing the error (format hints, constrained inputs, autocorrection) before polishing its wording.
