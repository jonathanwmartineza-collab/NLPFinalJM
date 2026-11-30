# Real-model test (on a WebGPU device)

The stress test's answer scores use a stand-in model, because the build machine has no WebGPU. This test runs the same
held-out questions through the real on-device models (Qwen3-4B "Quality", Llama-3.2-1B "Lite") with the exact
retrieval, prompts and answer clean-up the chat uses, then grades them with the same brief.

## What runs where

- The page is `web/eval.html` (code: `web/src/eval/main.ts`). It is on the `real-model-eval` branch only, so it is
  never part of the live site. Open it from that branch's free Netlify branch deploy
  (`https://real-model-eval--nlpfinaljm.netlify.app/eval.html`) or from `npm run dev` (`http://localhost:5173/eval.html`).
- Questions: `web/public/eval/questions.json` (the 324 fresh and 234 held-out questions; no expected answers in it).
- Results stay in the browser (localStorage) until downloaded; a reload resumes where it stopped.

## Run (about 15 to 25 s per answer on a laptop GPU for Quality)

1. Open the page in Chrome on a computer with a GPU and 8 GB of memory or more. Keep the live site closed (only one
   tab can hold the model).
2. Pick the model and the questions. For a quick check, set "Sample every" to 3 (108 fresh questions, about 35 min).
   The full fresh set is 324 questions, about 1.5 to 2 hours with Quality.
3. Press "1. Load model" (first time: a 2 to 3 GB download), then "2. Run". Keep the tab in front.
4. Press "Download results" when it finishes. The file is `real-model-results.json`.

## Score

```
node scripts/build-team.mjs
npx tsx scripts/score-real-model.ts real-model-results.json /tmp/real-eval 8
```

Grade each `/tmp/real-eval/judge-in-N.json` with `tests/grounding/judge-brief.md` (one grader per file), then count:
fully correct = verdict "correct" with no unsupported claim, over all questions, with app refusals from
`app-refused.json` counted correct only for oos questions. Report n and a 95% Wilson interval.
