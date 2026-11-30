# NIST SP 800-63B: password, throttling and session rules

- Source: NIST Special Publication 800-63B (Digital Identity Guidelines: Authentication and Authenticator Management, 800-63-4 series) — https://pages.nist.gov/800-63-4/sp800-63b.html (accessed 2026-11-30)
- Publisher: National Institute of Standards and Technology (NIST), US Department of Commerce
- Licence: unconfirmed · Copy in repo: link only

Why this matters for security-engineer: NIST SP 800-63B is the standard most password policies cite. Its SHALL and SHOULD rules settle arguments about length, complexity, rotation and lockout.

## Key facts
- NIST SP 800-63B requires a minimum password length of 15 characters when the password is the only factor; a password used only as part of multi-factor authentication may be shorter but at least 8 characters.
- NIST SP 800-63B says verifiers SHOULD support passwords of at least 64 characters and SHOULD accept all printing ASCII characters, the space character and Unicode, counting each Unicode code point as one character.
- NIST SP 800-63B says verifiers SHALL NOT impose composition rules such as required mixes of character types.
- NIST SP 800-63B says verifiers SHALL NOT require periodic password changes, but SHALL force a change when there is evidence of compromise.
- NIST SP 800-63B says verifiers SHALL check new or changed passwords against a blocklist of common, expected or compromised values, comparing the entire password, and SHALL tell the user why a password was rejected.
- NIST SP 800-63B says verifiers SHALL NOT offer password hints to unauthenticated users or ask knowledge-based security questions when a password is chosen.
- NIST SP 800-63B says verifiers SHALL allow password managers and autofill, SHOULD permit pasting, and SHOULD offer an option to show the password while typing.
- NIST SP 800-63B says the entire password SHALL be verified with no truncation, and SHOULD apply NFC Unicode normalisation before hashing.
- NIST SP 800-63B says passwords SHALL be salted and hashed with a password hashing scheme resistant to offline attack, using a salt of at least 32 bits, with the cost factor set as high as practical.
- NIST SP 800-63B rate limiting: consecutive failed attempts on one authenticator per account SHALL be limited to no more than 100; agencies may set lower limits.
- NIST SP 800-63B allows growing delays before lockout, giving 30 seconds up to one hour as an example, plus bot challenges and risk-based signals.
- NIST SP 800-63B out-of-band codes must have at least 6 decimal digits and a validity window of 10 minutes.
- NIST SP 800-63B session limits: AAL2 overall timeout SHOULD be no more than 24 hours with inactivity no more than 1 hour; AAL3 overall timeout SHALL be no more than 12 hours with inactivity SHOULD be no more than 15 minutes.
- NIST SP 800-63B AAL1 sessions SHOULD re-authenticate at least every 30 days.

## How to apply it here
- Use these numbers as the test oracle when a visitor asks whether a password policy is "secure enough": length and blocklist matter, forced symbols and 90-day rotation do not.
- Flag any policy that rotates passwords on a timer, bans paste, or truncates long passwords, citing the SHALL NOT rule.
