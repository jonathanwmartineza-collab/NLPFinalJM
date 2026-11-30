# Keyboard and ARIA rules for dropdown menus (APG Menu and Menubar pattern)

- Source: Menu and Menubar Pattern (ARIA Authoring Practices Guide) — https://www.w3.org/WAI/ARIA/apg/patterns/menubar/ (accessed 2026-11-30)
- Publisher: W3C Web Accessibility Initiative (WAI)
- Licence: W3C Software and Document License (WAI page footer's permissive licence) · Copy in repo: link only

Why this matters for accessibility-specialist: visitors often ask how to make a dropdown menu work with a keyboard and a screen reader; the APG menu pattern gives the exact keys, roles and states to check and to recommend.

## Key facts
- APG menu pattern: an ARIA menu is a widget offering a list of choices such as actions or functions, and a menu that stays visible on screen is a menubar, usually horizontal like a desktop application's menu bar.
- APG menu pattern focus rule: when a menu opens, or when a menubar receives focus, keyboard focus goes to the first item; authors must move focus into a menu themselves because Tab does not enter a menu.
- APG menu pattern Tab behaviour: menu and menubar are composite widgets, so Tab and Shift+Tab do not move between items; pressing Tab on an item leaves the menu or menubar and closes all menus and submenus.
- APG menu pattern arrow keys: in a vertical menu, Down Arrow moves to the next item and Up Arrow to the previous one, optionally wrapping; in a horizontal menubar, Right and Left Arrow move between items.
- APG menu pattern Enter key: on a menuitem with a submenu, Enter opens the submenu and focuses its first item; on any other item, Enter activates it and closes the menu.
- APG menu pattern Escape key: Escape closes the menu that holds focus and returns focus to where the menu was opened from, such as the menu button or the parent menuitem.
- APG menu pattern Home and End keys: when arrow-key wrapping is not supported, Home moves focus to the first item and End to the last item of the current menu or menubar.
- APG menu pattern type-ahead (optional): pressing a printable character moves focus to the next item whose label starts with that character.
- APG menu pattern item roles: items inside a menu or menubar use role menuitem, menuitemcheckbox or menuitemradio; checked items get aria-checked="true" and disabled items get aria-disabled="true".
- APG menu pattern disabled items: disabled menu items stay focusable but cannot be activated, while a separator is neither focusable nor interactive.
- APG menu pattern parent items: a menuitem that opens a submenu has aria-haspopup set to menu or true, and aria-expanded set to true while the submenu is visible and false while it is hidden.
- APG menu pattern focus management: either the menu container has tabindex -1 or 0 plus aria-activedescendant pointing at the focused item, or every item has tabindex -1 (except the first menubar item, which has tabindex 0).
- APG menu pattern labels: a role="menu" element is labelled with aria-labelledby pointing at the menuitem or button that opens it, or with aria-label; the default aria-orientation is vertical for menu and horizontal for menubar.

## How to apply it here
- When someone asks for a keyboard-friendly dropdown, test this sequence: open with Enter or Space, move with arrows, activate with Enter, close with Escape and confirm focus returns to the trigger.
- Flag as a failure any menu where Tab walks through every item, or where Escape closes the menu but leaves focus lost on the page body.
- Check with a screen reader that the trigger announces its expanded or collapsed state and that items announce as menu items with position.
- Advise that role="menu" is meant for application-style action menus; for a short list of site links, simpler native links and buttons may be easier to get right.
