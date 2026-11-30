# Tab bars for top-level mobile navigation (Apple HIG)

- Source: Tab bars (Human Interface Guidelines) — https://developer.apple.com/design/human-interface-guidelines/tab-bars.md (accessed 2026-11-30)
- Publisher: Apple Inc. (change log last entry 8 June 2026)
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for ux-architect: choosing the navigation model for a mobile app usually means deciding what goes in a bottom tab bar. Apple's guidance sets rules for what tabs are for, how many to have, labels, badges and empty sections.

## Key facts
- Apple HIG says a tab bar lets people move between the top-level sections of an app while keeping the navigation state inside each section.
- Apple HIG says a tab bar is for navigation, not actions; controls that act on the current view belong in a toolbar instead.
- Apple HIG says the tab bar should stay visible as people move between sections, because hiding it makes people forget where they are; the exception is a modal view, which is temporary and self-contained.
- Apple HIG says fewer tabs are generally easier to navigate, and an app with a complex information structure should consider a sidebar, or a tab bar that adapts to a sidebar.
- Apple HIG says to avoid overflow tabs: when space runs out on iOS and iPadOS the last tab becomes a More tab, which makes the hidden sections harder to reach and notice.
- Apple HIG says never disable or hide tab bar buttons when their content is unavailable, because it makes the interface look unstable; if a section is empty, explain why its content is unavailable.
- Apple HIG says tab bars should include text labels under or beside the icons, using single words whenever possible.
- Apple HIG says a tab badge (a red oval with a number or exclamation mark) should be reserved for critical new information so it keeps its meaning.
- On iOS the tab bar floats at the bottom of the screen and can include a dedicated search tab at the trailing end.
- On iPadOS the tab bar appears near the top of the screen and can be offered with a button that converts it into a sidebar for apps with more sections.
- When people can customise an iPadOS tab bar, Apple HIG recommends a default list of five or fewer tabs to keep continuity between compact and regular sizes.
- On tvOS the tab bar is 68 points tall with its top edge 46 points from the top of the screen, and these values cannot be changed.
- In visionOS the tab bar is vertical on the window's leading side and needs both a symbol and a short text label for each tab.

## How to apply it here
- Put only top-level destinations (nouns such as Home, Bookings, Profile) in a tab bar; put actions such as "New booking" in the screen itself.
- Plan for five or fewer tabs; if the sitemap has more top-level sections, regroup them or use a sidebar on larger screens.
- Specify an explained empty state for each tab instead of disabling tabs before the user has content.
