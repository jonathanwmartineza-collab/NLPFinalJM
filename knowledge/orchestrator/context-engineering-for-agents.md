# Context engineering for agents: attention budget, retrieval and sub-agents

- Source: Effective context engineering for AI agents — https://anthropic.com/engineering/effective-context-engineering-for-ai-agents (accessed 2026-11-30)
- Publisher: Anthropic (Engineering)
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for orchestrator: the studio director decides what each expert sees; this article explains why context is a scarce budget and when to compact, keep notes or split work across sub-agents.

## Key facts
- Anthropic's context engineering article was published on 29 September 2025 and frames context engineering as the step after prompt engineering: curating every token the model sees, including tools, data and message history.
- Context rot is the article's name for recall accuracy falling as the number of tokens in the context window grows; the decline is gradual, not a hard cliff.
- The context engineering article explains the attention budget: transformers let every token attend to every other token, which creates n squared pairwise relationships for n tokens.
- The context engineering article says system prompts should sit at the right altitude, between brittle hardcoded if-else logic and vague guidance that assumes shared context.
- The context engineering article recommends the minimal set of information that fully defines the expected behavior, noting that minimal does not necessarily mean short.
- The context engineering article says bloated tool sets with ambiguous choices are a common failure: if a human engineer cannot say which tool to use, the agent likely cannot either.
- The context engineering article recommends a small set of diverse, canonical few-shot examples instead of long lists of edge-case rules.
- Just-in-time retrieval in the context engineering article means agents keep lightweight identifiers such as file paths or links and load the data only when needed.
- Compaction, per the context engineering article, summarizes a conversation near the context limit and restarts with the summary; tune it first for recall, then for precision.
- Structured note-taking, per the context engineering article, means the agent writes notes such as a to-do list or NOTES.md outside the context window and reloads them later.
- In a sub-agent architecture, each sub-agent may use tens of thousands of tokens exploring but returns a condensed summary of about 1,000 to 2,000 tokens to the lead agent.
- The context engineering article matches techniques to tasks: compaction for long back-and-forth, note-taking for iterative work with clear milestones, multi-agent designs for complex research with parallel exploration.
- The context engineering article's advice while models keep improving is to do the simplest thing that works.

## How to apply it here
- Ask each expert for a short summary plus file paths, in line with the 1,000 to 2,000 token return size, and keep long work in files.
- For a long build, keep the plan in a notes file so the work survives compaction or a new session.
- For a small on-device model with a 4,096-token window, context rot argues for passing only the few best-matching knowledge bullets, not whole notes.
