# This website: how to use the experts and where their answers come from

- Source: Guide — https://nlpfinaljm.netlify.app/guide (accessed 2026-11-30)
- Publisher: This website
- Licence: MIT · Copy in repo: web/src/pages/ContentPages.tsx

Why this matters: visitors ask any expert how this site works, how answers are sourced and how to get started.

## Getting started
- Start in 3 steps: turn on the free AI (pick a model, the recommended one is already selected, and download it once; it runs on your device), ask a question for the whole team on the home page or pick one expert, then read the answer.
- In team mode the studio director (the orchestrator) combines the experts' answers into one, and each expert's contribution can be opened.
- Four ways to work: ask the whole team (the router picks 2 to 4 experts, they answer one after another on your device, and the red team checks big decisions); ask one expert; the One-shot Studio turns a short brief into a complete, accessible web page; the Prompt Library has tested one-shot build prompts.
- With no GPU, every expert page offers Copy this expert's prompt, to paste into any AI chat.
- In Claude Code, ask one expert with @agent-<slug> and the whole team with @agent-orchestrator, after putting the .claude/, knowledge/ and prompts/ folders in the project.

## How the website works
- Each expert is defined in one file; at build time a script validates them and turns them into the expert list and short on-device prompts.
- Answers are generated on your device; the only network traffic for AI is the one-time model download from Hugging Face.
- Generated pages run only in a sandbox with no access to this site, your data or the network.

## Where the experts' answers come from (grounded answers)
- Each expert answers only from its own sourced knowledge notes and the official documentation passages assigned to it, not from the model's memory.
- For every question the app searches those notes with BM25 keyword search and gives the model only the few passages that match best, up to 10 passages in about 2,800 characters.
- A question that asks two things is searched part by part, so each part gets its own passages.
- The model must put a source number like [1] after each sentence, and every answer ends with links to the original pages it used.
- If the notes don't cover a question well enough, or it names a product, law or version the notes never mention, the expert says it can't answer from its sourced notes and the model is not called, so it can't guess.
- The experts were stress-tested on hundreds of held-out questions graded for correct facts, correct sources and invented details; small on-device models can still miss or mix up details, so check the linked sources.

## Troubleshooting
- "This device can't run the free AI": use a recent Chrome or Edge on a laptop or desktop, turn hardware acceleration on and update graphics drivers.
- Out of memory: choose the Lite model and close other tabs and apps.
- Download stuck: check the connection and free disk space, then try again; finished parts are kept.
- "Running in another tab": only one tab can use the AI at a time; close the other one and reload.
- Projector or bright room: turn on high contrast with the contrast button next to the expert search.
