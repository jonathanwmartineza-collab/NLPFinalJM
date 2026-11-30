# Few-shot examples: order, balance and label biases (Calibrate Before Use)

- Source: Calibrate Before Use: Improving Few-Shot Performance of Language Models (ICML 2021, PMLR vol. 139) — http://proceedings.mlr.press/v139/zhao21c/zhao21c.pdf (accessed 2026-11-30)
- Publisher: Proceedings of Machine Learning Research (PMLR)
- Licence: unconfirmed (copyright 2021 by the authors) · Copy in repo: link only

Why this matters for prompt-engineer: few-shot examples are a core prompting tool, and this paper shows that their choice, order and label balance can swing accuracy from chance to near state-of-the-art, which is why example sets must be designed and tested.

## Key facts
- In Calibrate Before Use, changing only the order of four few-shot examples moved GPT-3 2.7B accuracy on SST-2 sentiment from 54.3% (near chance) to 93.4% (near state-of-the-art).
- Calibrate Before Use tested 15 prompt formats for SST-2; some formats scored higher on average, but every format still showed high variance across example sets.
- Calibrate Before Use found few-shot variance persists with more examples (still visible at 16) and with larger models up to GPT-3 175B.
- Majority label bias, as defined in Calibrate Before Use, is a model's tendency to favour answers that appear frequently among the prompt's examples, so class-imbalanced example sets skew predictions.
- Recency bias, per Calibrate Before Use, is a model's tendency to favour answers near the end of the prompt: with examples ordered Positive, Positive, Positive, Negative, about 90% of predictions were Negative.
- Common token bias, per Calibrate Before Use, is a model's tendency to favour labels common in pretraining text; on DBPedia, GPT-3 predicted "book" 11 times more often than "artist".
- Calibrate Before Use observed that going from zero-shot to one-shot can lower accuracy (DBPedia mean 36.0% to 25.9%) because the model repeats the single example's class.
- Contextual calibration estimates a model's label bias by feeding content-free inputs ("N/A", "[MASK]" and the empty string) and recording the predicted label probabilities.
- Contextual calibration then rescales outputs with W = diag(p_cf) inverse and b = 0, needing no extra training data.
- Contextual calibration improved mean accuracy by up to 30.0 points absolute and reduced variance across example sets in most cases.
- With contextual calibration, GPT-3 2.7B beat the uncalibrated 175B model by up to 19.3 points on some tasks.
- The Calibrate Before Use authors state calibration does not replace prompt engineering, but narrows the gap between best, average and worst example choices.

## How to apply it here
- Balance labels across few-shot examples and vary their order; never end the example list with several examples of the same class.
- Test a prompt with at least two or three different example orders in the eval set, and report the spread, not just the best run.
- If a classifier prompt always leans to one label, probe it with a content-free input such as "N/A" to see the built-in bias.
- On very small models, compare zero-shot with few-shot before assuming examples help.
