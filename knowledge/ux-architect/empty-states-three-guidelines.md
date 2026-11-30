# Designing empty states: status, learning cues and direct paths

- Source: Designing Empty States in Complex Applications: 3 Guidelines — https://www.nngroup.com/articles/empty-state-interface-design/ (accessed 2026-11-30)
- Publisher: Nielsen Norman Group (published 19 September 2021)
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for ux-architect: every state inventory has an empty row, and visitors ask for dashboards "with the empty and loading states too". This article separates the kinds of empty state and gives three guidelines, including the common bug of showing "No records" while data is still loading.

## Key facts
- Nielsen Norman Group defines empty states as containers, screens or panels with no content to show, either because the content does not exist yet or because it cannot be displayed.
- Empty states are especially common during onboarding and early use of complex applications, and leaving them blank causes confusion and lowers confidence.
- Kinds of empty state named in the article: unpopulated personal lists (favourites, recently viewed), unconfigured alerts, empty workspaces or dashboards, and searches or commands that return no results.
- Empty-state guideline 1: use the empty state to communicate system status, because a blank panel after a filter or query leaves people unsure whether the system is still working, has failed or found nothing.
- For a query with no results, the empty-states article recommends a brief message once processing ends, such as "There are no records to display for the selected date range".
- The empty-states article calls it especially harmful to show "No records" while content is still loading and then replace it with items, because people may lose trust or never see the content.
- Rule from the empty-states article: show a progress indicator while a process runs, and show a "no content" message only after it has finished.
- Empty-state guideline 2: use the empty state to give learning cues, explaining what the area is for and how it gets filled, for example "Star your favorites to list them here".
- Contextual help in an empty state is called a "pull revelation" because it appears only when people reach that element, which the article says is often more effective than a forced tutorial.
- Empty-state guideline 3: provide direct pathways to the key task that fills the space, such as a Create button plus a Learn more link in an empty alerts panel.
- The empty-states article criticises messages that say what to do but not how or where, such as "Send a request to view details", and recommends a direct link or explicit instructions.
- One example in the empty-states article offers two paths on an empty screen: connect real data sources, or load demo data to explore safely.
- Key takeaway from the empty-states article: never default to a completely empty container.

## How to apply it here
- In a state inventory, split "empty" into first use, cleared by the user, and no results; each needs different copy and actions.
- Never let a list show its "no items" state before loading has finished; specify loading first, then empty.
- Give every first-use empty state one primary action that creates the first item, and consider sample data for complex dashboards.
