# Web Push, badges and manifest id for iPhone Home Screen web apps

- Source: Web Push for Web Apps on iOS and iPadOS (WebKit blog) — https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/ (accessed 2026-11-30)
- Publisher: WebKit (Apple)
- Licence: unconfirmed · Copy in repo: link only

Why this matters for mobile-engineer: "can my PWA send notifications on iPhone?" is a deciding question between a PWA and a store app; this WebKit announcement states exactly when and how iOS allows it.

## Key facts
- WebKit announced Web Push for Home Screen web apps in iOS and iPadOS 16.4 (first beta on 16 February 2023), built on the Push API, the Notifications API and service workers.
- On iOS and iPadOS, Web Push works only for a site added to the Home Screen whose web app manifest sets display to standalone or fullscreen.
- An iOS Home Screen web app must request notification permission in response to a direct user action, such as tapping a subscribe button; iOS then shows the permission prompt.
- iOS users manage notification permission for each Home Screen web app in Notifications Settings, and notifications appear on the Lock Screen, in Notification Center and on a paired Apple Watch.
- iOS Web Push uses the same W3C standards-based Web Push that Safari 16.1 brought to macOS Ventura, and WebKit recommends feature detection rather than browser detection.
- iOS Web Push runs through the Apple Push Notification service but needs no Apple Developer Program membership; servers that restrict push endpoints must allow URLs from *.push.apple.com.
- Notifications from iOS Home Screen web apps respect Focus, and Focus settings apply across all devices where the same web app is installed.
- iOS and iPadOS 16.4 Home Screen web apps support the Badging API through setAppBadge and clearAppBadge, both in the foreground and while handling push events in the background.
- iOS 16.4 supports the web app manifest id member, a URL-form string that uniquely identifies the web app and is used to sync Focus settings across devices.
- From iOS 16.4, third-party browsers can offer Add to Home Screen in the Share menu if the app has the com.apple.developer.web-browser managed entitlement and shares a WKWebView showing an HTTP or HTTPS page.
- Sites added to the iOS Home Screen without a web app manifest or web-app-capable meta tag are saved as bookmarks, which from iOS 16.4 open in the user's default browser.
- If no Home Screen icon is provided, iOS 16.4 generates a monogram from the first letter of the site name instead of the older page screenshot.
- Manifest icons have been supported since iOS and iPadOS 15.4, and apple-touch-icon takes precedence over manifest icons when both exist.
- iOS 16.4 also brought the Screen Wake Lock, Screen Orientation and User Activation APIs and WebCodecs video support to Home Screen web apps.

## How to apply it here
- Tell iPhone users push only works after they add the app to the Home Screen, and show a subscribe button rather than prompting on page load.
- Set display to standalone and a stable manifest id before launch, since changing id later creates a different app identity.
