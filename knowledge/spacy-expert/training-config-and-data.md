# Training a spaCy pipeline: config.cfg, data and metrics

- Source: Training Pipelines & Models · spaCy Usage Documentation — https://spacy.io/usage/training (accessed 2026-11-30)
- Publisher: Explosion
- Licence: MIT · Copy in repo: link only

Why this matters for spacy-expert: "How do I teach spaCy to recognise product names it doesn't know?" sometimes needs a trained NER update, not only rules; this page gives the official workflow, the config defaults and how to read the training scores.

## Key facts
- spaCy statistical components such as the tagger, parser and ner make predictions from weight values learned from training examples, so training data must be representative of the text the model will process.
- spaCy training docs say training a model from scratch usually needs at least a few hundred examples for training and a few hundred for evaluation.
- spaCy recommends training with the spacy train command and a single config.cfg file; spacy init config creates a starter config and spacy init fill-config fills in all remaining defaults.
- A spaCy training config should be complete with no hidden defaults, and the filled config.cfg is exported with the trained pipeline as a record of every setting used.
- spaCy training data is stored as Doc objects in a DocBin saved in the binary .spacy format; for NER, setting doc.ents on each Doc (for example via doc.char_span) is all that is needed, and the v2 JSON training format is deprecated in v3.
- spaCy config overrides on the command line use the section path, for example --paths.train ./train.spacy; only existing settings can be overridden, and the SPACY_CONFIG_OVERRIDES environment variable takes precedence over CLI overrides and the file.
- The default spaCy [training] block sets dropout 0.1, patience 1600 (steps without improvement before early stopping, 0 disables it), max_epochs 0 (unlimited), max_steps 20000 and eval_frequency 200.
- The default spaCy optimizer is Adam.v1 with learn_rate 0.001, beta1 0.9, beta2 0.999, L2 0.01, grad_clip 1.0 and eps 1e-8; the default batcher is spacy.batch_by_words.v1 with a compounding.v1 size schedule from 100 to 1000 by 1.001.
- A spaCy config component block with source = "en_core_web_sm" copies a trained component with its weights to resume training, while factory = "ner" creates a new component with random weights.
- spaCy frozen_components in the [training] block are not updated during training and are kept as-is; annotating_components (v3.1+) lets earlier components set annotations that later components see during training.
- At runtime spaCy only uses the [nlp] and [components] blocks of config.cfg; the [training] and [initialize] blocks are used only for training and nlp.initialize.
- spaCy training output reports Loss (should fall, usually not to 0), Precision, Recall, F-score (harmonic mean of P and R), UAS/LAS for the parser and Speed in words per second.
- spaCy training.score_weights decide which scores pick the best model; for example dep_las 0.4, ents_f 0.4 and tag_acc 0.2, and a weight of null removes that score from the logs.

## How to apply it here
- Try rules (EntityRuler or SpanRuler) first; train only when the names are open-ended and context decides the label.
- When updating en_core_web_sm's ner, source it and freeze the other components so the tagger and parser keep their published accuracy.
- Keep a separate evaluation .spacy file the model never trains on, and report its ents_p, ents_r and ents_f.
- Commit the filled config.cfg so a training run can be reproduced exactly.
