# arc42: a 12-section template for architecture documentation

- Source: The arc42 template · 12 sections — https://arc42.org/overview (accessed 2026-11-30)
- Publisher: arc42 (open-source architecture documentation template)
- Licence: CC BY-SA 4.0 (site licence stated in the page footer) · Copy in repo: link only

Why this matters for software-architect: ADRs record single decisions, but a product also needs one place that explains goals, context, structure and risks. arc42 is a widely used, free template that the architect can tailor for that.

## Key facts
- The arc42 template has 12 sections, which can be tailored to the project, and each section has a clear purpose.
- arc42 section 1, Introduction and Goals, holds the fundamental requirements, especially the top quality goals.
- arc42 section 2, Constraints, records regulations and other external constraints the design must respect.
- arc42 section 3, Context and Scope, shows the external systems and interfaces the system talks to, which matches a C4 system context diagram.
- arc42 section 4, Solution Strategy, summarises the core ideas and solution approaches.
- arc42 section 5, Building Block View, shows the source code structure and modules refined level by level, and the template calls it usually the most extensive section.
- arc42 section 6, Runtime View, describes important runtime scenarios; section 7, Deployment View, describes hardware, infrastructure and deployment.
- arc42 section 8, Crosscutting Concepts, covers overarching, often technical topics such as technology choices, recurring patterns and development and deployment processes, and grows with each concept decided.
- arc42 section 9, Architectural Decisions, records important decisions unless they are described elsewhere, such as in separate ADR files.
- arc42 section 10, Quality Requirements, holds a quality tree and concrete quality scenarios.
- arc42 section 11, Risks and Technical Debt, lists known problems and risks; section 12, Glossary, defines the important domain terms as a shared language.
- The arc42 template is open source and free, including for commercial use, and has been used in practice since 2005.
- arc42 also offers a one-page canvas as a lighter alternative to the full template, and detailed per-section guidance on its documentation site.

## How to apply it here
- For a small product, use a short arc42-style document: goals (1), context (3), building blocks (5), deployment (7) and risks (11), and point section 9 at the docs/adr folder rather than repeating decisions.
- Write quality goals in section 10 as measurable scenarios, for example a p95 latency or an availability SLO.
- Keep the glossary current so agents and humans use the same names for the same things.
