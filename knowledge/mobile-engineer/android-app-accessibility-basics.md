# Android app accessibility basics: touch targets, contrast and labels

- Source: Make apps more accessible (Android Developers, Jetpack Compose) — https://developer.android.com/guide/topics/ui/accessibility/apps (accessed 2026-11-30)
- Publisher: Google (Android Developers)
- Licence: Android Developers Content License, as referenced in the page footer (exact terms unconfirmed) · Copy in repo: link only

Why this matters for mobile-engineer: when an app ships to Google Play as a native or React Native build, Android's own accessibility rules apply; they set the touch target, contrast and labelling numbers TalkBack users depend on.

## Key facts
- Android guidance says each interactive element should have a touch target of at least 48dp by 48dp, and larger is better.
- Android notes that touch targets can be smaller for precise pointer input such as a mouse or trackpad.
- In Jetpack Compose, the built-in Button, IconButton and ListItem already enforce the 48dp minimum touch target; custom clickable elements must be sized by hand, for example with sizeIn(minWidth = 48.dp, minHeight = 48.dp).
- Android text contrast rule: text smaller than 18sp, or bold text smaller than 14sp, needs a contrast ratio of at least 4.5:1 against its background.
- Android text contrast rule: all other (larger) text needs a contrast ratio of at least 3:1.
- Android suggests checking colour contrast with an online contrast checker or the Accessibility Scanner app.
- Every Android UI element should describe its purpose, usually through contentDescription; Compose Text elements need none because TalkBack reads their text.
- Android content descriptions should describe the purpose and result of an action, not visual details.
- Android labels should not include the element type: expose the type with the Role semantics property (such as Role.Button or Role.Switch) and label the control "Submit", not "Submit button".
- Android content descriptions should be unique; each item in a LazyColumn list should reflect its own content, such as a city name.
- Purely decorative Android elements should be hidden with hideFromAccessibility, and a decorative Icon inside another control takes null as its contentDescription.
- Android Lint, Compose testing and manual and automated tools can flag common accessibility issues.

## How to apply it here
- Use the same numbers when reviewing a React Native or Capacitor build for Android: 48dp hit areas, 4.5:1 body text contrast, and labels that say what the control does.
- Run Accessibility Scanner and a TalkBack pass on a real Android phone before calling a mobile build accessible.
