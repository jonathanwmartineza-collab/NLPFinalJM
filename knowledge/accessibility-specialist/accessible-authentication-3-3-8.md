# Accessible Authentication (Minimum), WCAG 2.2 SC 3.3.8: logins without memory tests or puzzles

- Source: Understanding Success Criterion 3.3.8: Accessible Authentication (Minimum) — https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html (accessed 2026-11-30)
- Publisher: W3C Web Accessibility Initiative (WAI)
- Licence: W3C Software and Document License (WAI page footer's permissive licence) · Copy in repo: link only

Why this matters for accessibility-specialist: login screens, one-time-code boxes and CAPTCHAs are frequent audit targets, and 3.3.8 is new in WCAG 2.2; visitors building sign-in flows need precise pass and fail rules.

## Key facts
- WCAG 2.2 SC 3.3.8 Accessible Authentication (Minimum) is Level AA: no step of an authentication process may require a cognitive function test unless that step offers an alternative method, an assisting mechanism, object recognition, or recognition of the user's own non-text content.
- WCAG SC 3.3.8 defines a cognitive function test as a task needing the user to remember, manipulate or transcribe information, such as memorising a password, typing characters, spelling correctly, calculating or solving puzzles.
- WCAG SC 3.3.8 identifiers: entering one's name, email address or phone number is not a cognitive function test, because these are personal and consistent across websites.
- WCAG SC 3.3.8 mechanisms that satisfy the rule include letting password managers fill the fields and allowing copy and paste so users do not re-type.
- WCAG SC 3.3.8 login forms pass with username or email and password fields when browsers and password managers can fill them, which generally works when the form meets SC 1.3.5 Input Purpose and SC 4.1.2 Name, Role, Value.
- WCAG SC 3.3.8 failure F109: blocking paste into password or code fields, or requiring a different format such as "enter the 1st, 3rd and 5th character", fails unless another method exists.
- WCAG SC 3.3.8 one-time codes: requiring manual transcription of a verification code fails; users must at least be able to paste the code and browsers must be able to fill it in.
- WCAG SC 3.3.8 split code inputs: six separate single-digit boxes where pasting the whole code fills only the first box force transcription and are a problem.
- WCAG SC 3.3.8 non-code factors such as hardware security keys, push approval in an app, and operating-system methods like Windows Hello, Touch ID or Face ID are not cognitive function tests.
- WCAG SC 3.3.8 CAPTCHAs: an audio CAPTCHA that must be transcribed does not count as an alternative, and maths CAPTCHAs or rotate-the-object puzzles are not excepted.
- WCAG SC 3.3.8 object recognition, such as "select all images with cars", is excepted at AA but not at AAA SC 3.3.9 Accessible Authentication (Enhanced).
- WCAG SC 3.3.8 multi-step logins: every step of multi-factor authentication must comply, and account recovery also needs a path without a cognitive function test.
- WCAG SC 3.3.8 sufficient techniques include G218 email link authentication and H100 properly marked-up email and password inputs; WebAuthn and OAuth sign-in are listed as potential future techniques.

## How to apply it here
- In a login audit, try pasting into every username, password and code field, and try a password manager autofill; record any blocked paste as F109.
- Check that inputs carry the right autocomplete values so autofill works, and that any CAPTCHA has a non-puzzle route.
- Recommend a show-password toggle as a helpful extra, and passkeys, email links or OAuth as the strongest alternatives.
- Remember 3.3.8 covers logging in to existing accounts, not account creation, though the same fixes help sign-up too.
