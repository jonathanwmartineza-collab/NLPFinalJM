# Spam-proofing a Netlify contact form (Akismet, honeypot, reCAPTCHA 2)

- Source: Spam filters | Netlify Docs — https://docs.netlify.com/manage/forms/spam-filters/ (accessed 2026-11-30)
- Publisher: Netlify
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for backend-engineer: "add a contact form that can't be spammed" is a top request; on Netlify the cheapest answer is Netlify Forms with its built-in filters, before writing any function.

## Key facts
- Netlify Forms filters every form submission for spam using Akismet; only submissions that pass appear in the form's Verified submissions list.
- Netlify Forms submissions that Akismet flags as spam are kept in a separate Spam submissions list in the form submissions UI.
- Netlify Forms supports two extra spam defences, a honeypot field and a reCAPTCHA 2 challenge, which can be used together.
- Netlify Forms rejects submissions that fail the honeypot or reCAPTCHA 2 check outright, and those junk submissions do not even appear in the Spam submissions list.
- A honeypot field is a hidden form field that humans cannot see but bots fill in; a Netlify form names it with the netlify-honeypot attribute on the form tag, for example netlify-honeypot="bot-field".
- The Netlify honeypot input must exist in the form but be hidden with CSS or JavaScript; Netlify strips the netlify-honeypot attribute during post-processing and quietly rejects any submission where that field has a value.
- When a Netlify form is submitted with AJAX, the honeypot field name must be in the POST body; using FormData() to encode the body includes it automatically.
- Netlify-provided reCAPTCHA 2 is enabled by adding data-netlify-recaptcha="true" to the form tag and to an empty div where the challenge should render.
- Netlify validates reCAPTCHA 2 server-side; if validation fails, the visitor is redirected back to the same page and the submission is rejected.
- Netlify allows one Netlify-provided reCAPTCHA 2 challenge per page; for more than one per page, use a custom reCAPTCHA 2.
- Custom reCAPTCHA 2 on Netlify needs environment variables SITE_RECAPTCHA_KEY (scope must include Builds and Runtime) and SITE_RECAPTCHA_SECRET (scope must include Runtime).
- With custom reCAPTCHA 2, Netlify accepts a submission only if it includes a valid g-recaptcha-response value, which must also be in the body of an AJAX POST.
- A Netlify form is marked for processing with the data-netlify="true" attribute on the form element, as in the page's examples.

## How to apply it here
- Start with Netlify Forms plus a honeypot field: zero server code, Akismet on by default.
- Add reCAPTCHA 2 only if spam still gets through, since it adds friction and a third-party script; check the privacy impact first.
- In a React (JavaScript-rendered) form, post with FormData so honeypot and captcha fields are sent.
