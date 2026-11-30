# Making prototypes before committing to build

- Source: Making prototypes — https://www.gov.uk/service-manual/design/making-prototypes (accessed 2026-11-30)
- Publisher: Government Digital Service (GOV.UK Service Manual)
- Licence: OGL-UK-3.0 · Copy in repo: link only

Why this matters for product-strategist: the cheapest way to test a risky idea is often a prototype, not a build. This guide says when prototypes are required, which kind to use, and why prototype code must not become production code.

## Key facts
- The GOV.UK Service Manual says teams must make prototypes to explore, share and test designs before committing to build anything.
- Prototypes let a team quickly make and test multiple designs and discard the ones that do not test well.
- GOV.UK lists four benefits of prototyping: better usability, building the right service, a shared team understanding, and exploring ideas faster and at lower risk than production code.
- Prototypes must be used in the alpha phase to test different design approaches, and should continue in beta and live to explore new features or improvements.
- Prototype styles range from a quick pen-and-paper sketch to a code prototype that works like a fully interactive website; GOV.UK advises using whichever best meets the need at the time.
- Sketches are useful for exploring and discussing basic ideas with colleagues, while code prototypes are better for user research because they are more realistic.
- Code prototypes look and behave almost like the real thing on mobile and desktop, so test participants are less distracted and the team stays aware of web constraints.
- Prototype code does not need production standards; it does not need to be secure or perform well under heavy traffic.
- GOV.UK warns: do not just copy prototype code into production, because production code must be good quality.
- Published prototypes must be password-protected so members of the public do not mistake them for a real service.
- The GOV.UK Prototype Kit must not be used to make live services, because it lacks the security and performance features a live service needs.
- Building with the GOV.UK Prototype Kit needs basic HTML knowledge, such as what tags and attributes are, or a developer on the team.

## How to apply it here
- For the top risky assumption, name the lowest-fidelity prototype that can test it: a sketch for team alignment, a clickable prototype for user tests.
- Label prototypes as throwaway in the spec and plan separate production stories for anything that tests well.
- Keep any shared prototype behind a password or clearly marked as a demo so nobody mistakes it for the product.
- Keep using small prototypes after launch to test new features before adding them to the backlog.
