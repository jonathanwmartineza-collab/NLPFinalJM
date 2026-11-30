# This website: privacy note (what happens to your messages and the model download)

- Source: Privacy note — https://nlpfinaljm.netlify.app/privacy (accessed 2026-11-30)
- Publisher: This website
- Licence: MIT · Copy in repo: web/src/pages/ContentPages.tsx

Why this matters: visitors ask whether what they type is sent anywhere and what the site stores.

## Your messages stay on your device
- The AI runs in your browser: what you type to the experts and the Studio is processed on your device and is not sent to the site or to any AI company.
- Chats and Studio pages are saved in this browser (localStorage and IndexedDB); "Clear" erases that tool's work (with Undo), and "Free up space" deletes everything the site stored, including the downloaded model.
- The site has no accounts, no analytics and no cookies.

## The model download
- Turning the AI on downloads the chosen model from Hugging Face (and a small program file from GitHub); like any website, they receive your IP address and browser details for that download, and their own privacy policies apply.
- The model is saved in the browser so it doesn't download again, and the Privacy page has a button to delete downloaded models.

## Voice and AI content
- Dictation uses the browser's speech recognition, which may send audio to the browser maker's speech service; reading answers aloud uses voices on your device.
- All answers and pages are produced by small AI models and can be wrong: review them before relying on them, and don't treat them as legal, financial or medical advice.
