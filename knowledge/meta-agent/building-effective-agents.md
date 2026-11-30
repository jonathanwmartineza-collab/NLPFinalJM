# Building effective agents: workflows, agents and when to use each

- Source: Building effective agents — https://www.anthropic.com/research/building-effective-agents (accessed 2026-11-30)
- Publisher: Anthropic
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for meta-agent: deciding whether a request needs a new agent, a skill or a fixed workflow is the meta-agent's first call, and this article sets out the patterns and trade-offs.

## Key facts
- Anthropic's "Building effective agents" was published on December 19, 2024, and the page notes that much of the tooling it mentions has changed since.
- Anthropic defines workflows as systems where LLMs and tools follow predefined code paths, and agents as systems where the LLM directs its own process and tool use.
- Anthropic advises finding the simplest solution possible and adding agentic complexity only when it is needed, since agentic systems trade latency and cost for task performance.
- For many applications, Anthropic says optimizing a single LLM call with retrieval and in-context examples is enough, without any agentic system.
- The augmented LLM, Anthropic's basic building block, is an LLM given retrieval, tools and memory, ideally behind a clear, well-documented interface.
- Prompt chaining splits a task into fixed sequential LLM calls with optional programmatic checks between them, trading latency for accuracy.
- Routing classifies an input and sends it to a specialised follow-up, for example easy questions to a smaller model and hard ones to a more capable model.
- Parallelization has two forms: sectioning runs independent subtasks at once, and voting runs the same task several times for diverse outputs.
- The orchestrator-workers pattern has a central LLM split a task, delegate parts to worker LLMs and combine results, suited to work whose subtasks cannot be predicted in advance.
- The evaluator-optimizer pattern pairs one LLM that generates with another that critiques in a loop, useful when evaluation criteria are clear and iteration measurably helps.
- Autonomous agents suit open-ended problems with unpredictable step counts; Anthropic warns of higher cost and compounding errors and advises sandboxed testing with guardrails.
- Anthropic's three core principles for agents are simplicity, transparency about planning steps, and a carefully crafted agent-computer interface through tool documentation and testing.
- Anthropic recommends giving tool definitions as much prompt-engineering care as main prompts and applying poka-yoke, such as requiring absolute file paths to remove path errors.
- Anthropic advises starting with LLM APIs directly and understanding any framework's underlying code, because framework abstractions can hide prompts and responses.

## How to apply it here
- Prefer extending an existing agent's skill or prompt over adding a new agent, in line with the simplest-solution rule.
- Use the orchestrator-workers pattern only for multi-part builds; single questions go straight to one expert (routing).
- Write each agent's tool list and examples as carefully as its main prompt.
