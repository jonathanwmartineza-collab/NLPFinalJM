# Kanban Guide 2025: Definition of Workflow, WIP control and flow metrics

- Source: The Kanban Guide (v2025.5) — https://kanbanguides.org/english/ (accessed 2026-11-30)
- Publisher: Kanban Guides (kanbanguides.org)
- Licence: Creative Commons (the page names both CC BY-SA 4.0 and CC BY 4.0 in different sections) · Copy in repo: link only

Why this matters for delivery-lead: when a build is a steady stream of fixes rather than fixed milestones, the Kanban Guide gives the minimum rules for limiting work in progress and the four measures that make a delivery forecast honest.

## Key facts
- The Kanban Guide v2025.5 is dated May 2025 and replaces the earlier v2020.12 and v2020.7 editions.
- The Kanban Guide defines Kanban as a strategy for optimizing the flow of value through a process, and defines flow as the movement of potential value through a system.
- Kanban has three practices: defining and visualizing a workflow, actively managing items in a workflow, and improving a workflow; together they form a Kanban system.
- The Kanban Definition of Workflow (DoW) must at minimum name the work items, their start and finish points, the states between them, how WIP is controlled, explicit policies for moving items, and a service level expectation.
- Kanban work in progress (WIP) means work items that have started but not finished, that is, items in the defined states between the start and finish points.
- A Kanban service level expectation (SLE) is a forecast of how long one item should take from start to finish, stated as elapsed time plus a probability, for example 85% within eight days.
- A Kanban SLE should be based on historical cycle time; a best guess is acceptable until enough data exists.
- The Kanban Guide does not prescribe a numeric WIP limit, but members must explicitly control the number of items between start and finish.
- Kanban WIP control should create a pull system: new work is started only when there is a clear signal of capacity, such as WIP dropping below the agreed control.
- Active management in Kanban includes controlling WIP, preventing unnecessary ageing of items by checking age against the SLE, and unblocking blocked work.
- The four mandatory Kanban flow metrics are WIP, Throughput (items finished per unit of time), Work Item Age (time since an unfinished item started) and Cycle Time (time from start to finish).
- The Kanban Guide says flow metrics are only meaningful when they inform the three practices, and teams may rename them, for example Flow Time or Delivery Rate.
- The 2025 Kanban Guide moved the SLE into the Definition of Workflow and renamed the section Kanban Measures to Flow Metrics.

## How to apply it here
- For a stream of small fixes, write a one-paragraph Definition of Workflow: what counts as started (branch opened), what counts as finished (deployed and verified live), and the WIP limit.
- Report Work Item Age for anything open longer than the SLE; an old item is a risk to name in status, not to hide.
- Forecast with a range from past cycle times ("85% of fixes ship within N days"), never a single promised date.
