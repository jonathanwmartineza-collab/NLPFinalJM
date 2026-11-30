# Storing passwords safely (OWASP Password Storage Cheat Sheet)

- Source: Password Storage - OWASP Cheat Sheet Series — https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html (accessed 2026-11-30)
- Publisher: OWASP Foundation (OWASP Cheat Sheet Series)
- Licence: unconfirmed (not stated on the page read) · Copy in repo: link only

Why this matters for backend-engineer: login pages, account systems and password gates must hash secrets with the right algorithm and parameters; this cheat sheet gives the exact minimum settings visitors ask about.

## Key facts
- OWASP Password Storage: passwords must never be stored in plain text and must be hashed with a slow algorithm such as Argon2id, bcrypt or PBKDF2, not encrypted.
- OWASP Password Storage: fast hashes such as SHA-256, MD5 and SHA-1 are not suitable for passwords because attackers can try huge numbers of guesses quickly.
- Argon2id minimum configuration recommended by OWASP: 19 MiB of memory (m=19456), 2 iterations (t=2) and parallelism 1 (p=1); equivalent options include m=47104 t=1 p=1 and m=12288 t=3 p=1.
- Argon2id is the preferred variant of Argon2 (winner of the 2015 Password Hashing Competition) because it balances resistance to side-channel and GPU attacks.
- scrypt is the OWASP fallback when Argon2id is unavailable, with a minimum of N=2^17 (128 MiB), r=8 (1024 bytes) and p=1.
- bcrypt should only be used in legacy systems, with a work factor of at least 10, and passwords must be limited to 72 bytes because most bcrypt implementations ignore input past 72 bytes.
- PBKDF2 is the choice when FIPS-140 compliance is required: PBKDF2-HMAC-SHA256 with 600,000 iterations, or PBKDF2-HMAC-SHA512 with 220,000 iterations.
- A salt is a unique random value per password that stops rainbow-table attacks and hides when two users share a password; most modern hashing libraries generate the salt automatically.
- A pepper is one secret shared by all stored passwords, kept outside the database (in a secrets vault or HSM), and gives extra defence if only the database leaks.
- Changing a compromised pepper forces every affected user to reset their password, because the old hashes cannot be recomputed without the plaintext.
- OWASP work factor rule of thumb: computing one password hash should take less than one second, and too high a work factor can let attackers exhaust server CPU with login attempts.
- Legacy MD5 or SHA-1 password hashes should be re-hashed with a modern algorithm when each user next logs in, and the PHC string format stores algorithm and parameters with the hash to ease upgrades.
- Password hashing input must accept all Unicode code points, including emoji and NULL bytes, without reducing entropy first.

## How to apply it here
- Prefer a managed auth provider; if hashing yourself on a serverless function, use Argon2id at the OWASP minimum and benchmark it under one second.
- A shared-password gate that only compares one environment-variable secret is not password storage; it still needs rate limiting and a constant-time comparison.
- Never log passwords or hashes, and keep any pepper in an environment variable separate from the user store.
