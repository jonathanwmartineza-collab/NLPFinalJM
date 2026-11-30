# The Twelve-Factor App methodology

- Source: The Twelve-Factor App — https://12factor.net/ (accessed 2026-11-30)
- Publisher: The Twelve-Factor App project (Heroku / Salesforce)
- Licence: unconfirmed · Copy in repo: link only

Why this matters for software-architect: the twelve factors are a shared checklist for any web app or API meant to run on cloud platforms such as Netlify, and they give names to the rules the architect enforces (config in env vars, stateless processes, logs as streams).

## Key facts
- The Twelve-Factor App is a methodology for building software-as-a-service web apps in any programming language with any backing services such as databases, queues or caches.
- The Twelve-Factor App goals: declarative setup automation, a clean contract with the operating system for portability, deployability on cloud platforms without server administration, minimal dev/prod differences for continuous deployment, and scaling without major changes.
- Twelve-Factor factor I, Codebase: one codebase tracked in revision control, deployed many times (for example to staging and production).
- Twelve-Factor factor II, Dependencies: explicitly declare and isolate every dependency rather than relying on packages already installed on the system.
- Twelve-Factor factor III, Config: store configuration, such as credentials and per-deploy settings, in environment variables rather than in code.
- Twelve-Factor factor IV, Backing services: treat databases, queues, mail services and caches as attached resources that can be swapped by changing config.
- Twelve-Factor factor V, Build, release, run: keep the build stage strictly separate from the run stage.
- Twelve-Factor factor VI, Processes: run the app as one or more stateless processes; anything that must persist lives in a backing service.
- Twelve-Factor factor VII, Port binding: the app exports its services by binding to a port.
- Twelve-Factor factor VIII, Concurrency: scale out by running more processes (the process model) rather than by making one process bigger.
- Twelve-Factor factor IX, Disposability: maximise robustness with fast startup and graceful shutdown.
- Twelve-Factor factor X, Dev/prod parity: keep development, staging and production as similar as possible.
- Twelve-Factor factor XI, Logs: treat logs as event streams written to output, not as files the app manages.
- Twelve-Factor factor XII, Admin processes: run admin and management tasks, such as migrations, as one-off processes.
- The Twelve-Factor App page footer says it was last updated in 2017, and it is published in 19 languages.

## How to apply it here
- Serverless functions on a static host already enforce several factors (stateless processes, disposability); design so no request relies on memory from an earlier request.
- Put every secret and per-environment setting in the host's environment variables, never in the repository or a client bundle.
- Run database migrations as a separate one-off step in the deploy pipeline, not on app start-up.
