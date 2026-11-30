# AWS Well-Architected Framework: pillars, terms and trade-offs

- Source: Definitions - AWS Well-Architected Framework — https://docs.aws.amazon.com/wellarchitected/latest/framework/definitions.html (accessed 2026-11-30)
- Publisher: Amazon Web Services
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for software-architect: a well-architected review gives the architect a standard vocabulary for trade-offs (reliability versus cost, and so on) and for words like availability, durability and eventual consistency. The ideas apply on any host, not only AWS.

## Key facts
- The AWS Well-Architected Framework is built on six pillars: operational excellence, security, reliability, performance efficiency, cost optimization and sustainability.
- AWS Well-Architected operational excellence is the ability to support development and run workloads effectively, gain insight into operations and continuously improve processes to deliver business value.
- AWS Well-Architected reliability is the ability of a workload to perform its intended function correctly and consistently when expected, including operating and testing it through its whole lifecycle.
- AWS Well-Architected performance efficiency is using computing resources efficiently to meet requirements and keeping that efficiency as demand and technology change.
- AWS Well-Architected cost optimization is running systems to deliver business value at the lowest price point; sustainability is reducing energy use and the total resources a workload needs.
- The AWS Well-Architected Framework says architecture involves trade-offs between pillars driven by business context, but security and operational excellence are generally not traded off against the other pillars.
- AWS Well-Architected trade-off examples: favour cost and sustainability over reliability in development environments, pay more for reliability in mission-critical systems, and prioritise performance in ecommerce because speed affects sales.
- AWS Well-Architected defines a component as the code, configuration and resources that together meet one requirement, a workload as a set of components that deliver business value, and architecture as how components work together.
- AWS Well-Architected defines availability as a system's ability to provide its designed function at a given point in time, and durability as remaining functional over time without losing data.
- AWS Well-Architected defines horizontal scaling as adding more computers, in contrast to vertical scaling, which adds resources to one computer; elasticity is acquiring resources when needed and releasing them afterwards.
- AWS Well-Architected defines a system as eventually consistent when there is a period during which different copies may return different answers to the same query.
- AWS Well-Architected rates effort as high (weeks to months), medium (days to weeks) or low (hours to days).
- AWS Well-Architected reviews flag high risk issues (foundational must-do practices, such as securing the account) and medium risk issues (enabling practices, such as rotating credentials); there is no low risk issue item.

## How to apply it here
- In each architecture proposal, add a short section per pillar stating the choice made and what was traded away.
- Never trade away security or operational basics (secrets on the server, logging, rollback) to save cost or time.
- Use the defined terms (availability, durability, eventual consistency) consistently in ADRs so readers know exactly what is promised.
