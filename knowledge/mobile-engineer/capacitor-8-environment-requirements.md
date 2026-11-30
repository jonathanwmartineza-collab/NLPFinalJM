# Capacitor 8 environment requirements for wrapping a web app

- Source: Environment Setup (Capacitor documentation, v8) — https://capacitorjs.com/docs/getting-started/environment-setup (accessed 2026-11-30)
- Publisher: Ionic (Capacitor project)
- Licence: unconfirmed (no licence statement on the page) · Copy in repo: link only

Why this matters for mobile-engineer: wrapping an existing web app with Capacitor is one of this agent's three paths; the tool versions below decide whether a team can build iOS and Android shells on the machines they have.

## Key facts
- The Capacitor environment setup page read on the access date documents Capacitor version 8 (v8 in the docs version selector).
- Capacitor 8 requires Node.js 22 or higher for all targets, and Node.js alone is enough to build Progressive Web Apps.
- Building iOS apps with Capacitor requires macOS; Ionic Appflow can do cloud iOS builds without a Mac, but local tools are recommended for testing.
- Capacitor 8 requires at least Xcode 26.0 for iOS builds, installed from the Mac App Store.
- Capacitor iOS builds need the Xcode Command Line Tools (xcode-select --install); xcode-select -p should then print the Xcode.app Developer path.
- Swift Package Manager is the default iOS dependency manager from Capacitor 8 onward; CocoaPods was the default in Capacitor 7 and earlier.
- CocoaPods remains optional in Capacitor 8 and is chosen with --packagemanager CocoaPods when running npx cap add ios.
- Capacitor 8 requires at least Android Studio 2025.2.1 for Android builds, and Android Studio installs a suitable JDK so no separate JDK is needed.
- Capacitor Android builds need the Android SDK tools and at least one SDK Platform for API 24 or greater, installed through the Android Studio SDK Manager.
- The Capacitor page cites Android 16 (API 36) as the latest stable Android version.
- With npm 12, dependency install scripts do not run until approved; npx cap doctor (Capacitor CLI 8.6.0 or later) lists blocked packages, and npm install-scripts approve plus npm rebuild fixes them.
- npm 12 install-script approvals are pinned to an exact package version, so they must be repeated after upgrading a package.
- npm 12 refuses git dependencies with error EALLOWGIT; the Capacitor page suggests the nightly npm package or the --allow-git=root flag when a git dependency is required.

## How to apply it here
- Before choosing Capacitor, confirm the team has a Mac with Xcode 26 or a cloud build service for iOS.
- Run npx cap doctor first when a Capacitor build fails after an npm upgrade.
- State the Capacitor major version in every answer, since these minimums change with each major release.
