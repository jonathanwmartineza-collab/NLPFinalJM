# App Store review rules that hit wrapped and cross-platform apps

- Source: App Review Guidelines (Apple Developer) — https://developer.apple.com/app-store/review/guidelines/ (accessed 2026-11-30)
- Publisher: Apple
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for mobile-engineer: wrapping a website with Capacitor or shipping an Expo app only pays off if Apple accepts it; these guideline numbers explain the most common rejections for web-based and cross-platform apps.

## Key facts
- App Store guideline 4.2 Minimum Functionality expects features, content and UI that lift an app beyond a repackaged website; apps that are not useful, unique or app-like may be rejected.
- App Store guideline 4.2.2 says that, apart from catalogs, apps should not mainly be marketing material, adverts, web clippings, content aggregators or a collection of links.
- App Store guideline 4.2.3 says an app must work on its own without installing another app, and if it must download extra resources at first launch it must disclose the size and ask the user first.
- App Store guideline 4.2.6 rejects apps made from a commercialised template or app-generation service unless the content provider submits them directly.
- App Store guideline 2.5.2 requires apps to be self-contained and forbids downloading or executing code that adds or changes the app's features, with a narrow exception for educational coding apps.
- App Store guideline 4.7 allows HTML5 and JavaScript mini apps, mini games, chatbots and plug-ins outside the binary, but the developer is responsible for them and 4.7.2 bars exposing native platform APIs to them without Apple's permission.
- App Store guideline 2.5.6 requires apps that browse the web to use Apple's WebKit framework and WebKit JavaScript; an entitlement for alternative browser engines exists for the EU and Japan.
- App Store guideline 5.1.1(v) says an app that lets users create an account must also let them delete the account from inside the app.
- App Store guideline 5.1.1 also says apps without significant account-based features should be usable without a login, and may not demand personal data unless it is relevant to core functionality or legally required.
- App Store guideline 4.8 says apps using a third-party social login for the primary account must also offer an equivalent login that limits data to name and email, allows a private email and does not track for ads without consent.
- App Store guideline 2.1 App Completeness requires final builds with working URLs and no placeholder content; apps with a login must include a demo account and a live back end for review, and crashing or incomplete apps are rejected.
- App Store guideline 3.1.1 requires in-app purchase to unlock digital features or content, such as subscriptions or premium content; licence keys, QR codes or cryptocurrency cannot be used to unlock them instead.
- App Store guideline 2.3.7 limits app names to 30 characters and bars trademarked terms, other apps' names and prices in metadata; 2.3.3 says screenshots must show the app in use, not only a splash or login screen.
- After approval, App Store availability on storefronts can take up to 24 hours, and rejections can be discussed or appealed through App Store Connect.

## How to apply it here
- Before wrapping a website for iOS, list the native value it adds (offline use, push, device features); if there is none, recommend a PWA instead.
- Plan in-app account deletion, a reviewer demo account and IAP for digital goods from day one, because each is a common rejection reason.
