# Multiagent debate for factuality and reasoning

- Source: Improving Factuality and Reasoning in Language Models through Multiagent Debate (arXiv:2305.14325) — https://ar5iv.labs.arxiv.org/html/2305.14325 (accessed 2026-11-30)
- Publisher: arXiv (ar5iv rendering), paper from MIT CSAIL and Google Brain researchers
- Licence: unconfirmed · Copy in repo: link only

Why this matters for orchestrator: when experts disagree, the director can let them see each other's answers and revise; this paper measures what that debate gains, what it costs and how it can go wrong.

## Key facts
- In multiagent debate, several instances of a language model answer independently, then read the other agents' answers and write updated answers over several rounds until they usually converge.
- Multiagent debate needs only black-box text access to the model and uses the same prompts across tasks.
- The multiagent debate default setup was 3 agents and 2 rounds, chosen to limit computational cost.
- On arithmetic, multiagent debate scored 81.8 versus 67.0 for a single agent, 72.1 with reflection and 69.0 with majority vote.
- On GSM8K, multiagent debate scored 85.0 versus 77.0 for a single agent and 81.0 with majority vote.
- On factuality, multiagent debate raised biography accuracy from 66.0 to 73.8 and MMLU from 63.9 to 71.1, while self-reflection lowered MMLU to 57.7.
- Multiagent debate performance rose with more agents and with more rounds, but plateaued after about four rounds.
- With five or more debating agents, the paper summarized other agents' answers into one message instead of concatenating them, which cut context length and improved results.
- In multiagent debate, prompts that made agents more stubborn produced longer debates and better final answers; agents were otherwise generally agreeable.
- A debate between two different models on 20 GSM8K problems solved 17, versus 11 and 14 for each model alone.
- On uncertain facts, debating agents tended to disagree and drop the fact, which improved factual accuracy.
- Multiagent debate limitations: higher cost from many generations, models focusing on the most recent responses in long debates, and confident convergence on wrong answers.

## How to apply it here
- When two experts disagree on a decision, share each one's answer with the other for one revision round before deciding.
- Summarize opposing views before passing them on, rather than pasting full transcripts.
- Treat a confident consensus as a claim still needing evidence; debate can converge on a wrong answer.
