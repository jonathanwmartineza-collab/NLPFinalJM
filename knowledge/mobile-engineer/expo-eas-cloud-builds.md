# Expo cloud builds (EAS Build) for iOS and Android binaries

- Source: Expo Build (EAS Build introduction, Expo documentation) — https://docs.expo.dev/build/introduction/ (accessed 2026-11-30)
- Publisher: Expo
- Licence: unconfirmed (no licence line read on the page) · Copy in repo: link only

Why this matters for mobile-engineer: when the answer to "Expo or PWA?" is a store app, the next questions are how to build iOS binaries without local setup and how to hand test builds to people; this page states what Expo's hosted build service does.

## Key facts
- Expo's build service (EAS Build) is a hosted service that builds Android and iOS app binaries in the cloud for Expo and React Native projects.
- EAS Build output can go to the app stores or to internal distribution for testers.
- Expo says EAS Build works with any native project, with or without Expo or React Native, though its defaults are tuned for Expo and React Native.
- The EAS CLI command eas build --platform all builds both platforms, and --platform android or --platform ios builds one.
- eas build --local runs the same build on the developer's own machine instead of Expo's cloud.
- EAS Build profiles are named sets of build settings kept in the eas.json file.
- Setting "distribution": "internal" in an eas.json profile produces Android APKs and iOS ad hoc builds that can be shared through a single URL; iOS internal builds support ad hoc and enterprise provisioning.
- EAS Build can generate and manage Android keystores, iOS provisioning profiles and distribution certificates, or use credentials the developer supplies.
- The --auto-submit flag sends a successful EAS build to the app stores through Expo's submit service.
- EAS Build has first-class support for expo-updates, with per-profile update channels and runtime version guidance.
- EAS Build runs Android builds on Linux runners in Google Cloud Platform and iOS builds on macOS runners in Expo's own macOS cloud, so no local Mac is needed to start an iOS build.
- eas build:dev reuses a team member's existing development build when the project fingerprint matches.
- Expo lists EAS Build as not suited to debugging native code locally, and describes the service as new and rapidly evolving with a separate limitations page.
- The EAS Build introduction page does not state whether the service is free or paid.

## How to apply it here
- For a store app, set up an internal profile first so testers can install from one link before any store review.
- Never quote EAS pricing from this note; check Expo's own pricing page on the day.
- Keep signing credentials managed by EAS unless the team already owns them, and record which choice was made.
