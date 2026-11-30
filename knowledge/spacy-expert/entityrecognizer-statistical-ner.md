# How spaCy's statistical NER component works and where it fails

- Source: EntityRecognizer · spaCy API Documentation — https://spacy.io/api/entityrecognizer (accessed 2026-11-30)
- Publisher: Explosion
- Licence: MIT · Copy in repo: link only

Why this matters for spacy-expert: visitors ask why "Apple" is an organisation in one sentence and not in another; the answer is that the ner component is a statistical, transition-based model whose decisions depend on context, and this page states its design assumptions and limits.

## Key facts
- The spaCy EntityRecognizer (pipeline name "ner") is a transition-based named entity recognition component that predicts non-overlapping labelled spans of tokens.
- The spaCy EntityRecognizer loss optimises whole-entity accuracy, so the component is likely to perform poorly when annotators disagree a lot about entity boundary tokens.
- The spaCy EntityRecognizer assumes the most decisive evidence for an entity sits near the entity's first tokens, so long entities defined by words in their middle are a poor fit for it.
- The spaCy EntityRecognizer writes predictions to Doc.ents as a tuple and mirrors each label onto tokens in Token.ent_type_ and Token.ent_iob_; by definition each token can hold only one entity label.
- When Doc.ents is set by hand to create training data, every span must be valid and non-overlapping, otherwise spaCy raises an error.
- The spaCy EntityRecognizer default model architecture is spacy.TransitionBasedParser.v2 with state_type "ner", hidden_width 64 and maxout_pieces 2, fed by a spacy.HashEmbedCNN.v2 tok2vec with width 96, depth 4, embed_size 2000 and window_size 1.
- The spaCy EntityRecognizer uses the BILUO transition system internally (moves such as B-PERSON, I-PERSON, L-PERSON, U-PERSON), and its labels property strips those prefixes to report plain labels.
- The spaCy EntityRecognizer incorrect_spans_key setting names a SpanGroup in doc.spans holding spans known to be wrong, and the model learns not to predict exactly those spans; it defaults to None.
- The spaCy EntityRecognizer update_with_oracle_cut_size setting (default 100) cuts long training sequences into shorter segments; the docs say the model is not very sensitive to it.
- The spaCy EntityRecognizer default scorer is spacy.scorer.get_ner_prf, which reports entity precision, recall and F-score.
- EntityRecognizer.initialize needs at least one gold Example; labels found in a representative sample are added automatically, so add_label is not required, and the init labels CLI command can precompute a reusable label JSON.
- EntityRecognizer.set_output resizes the output layer, and the docs warn that resizing an already trained model risks "catastrophic forgetting" of what it learned.
- EntityRecognizer.pipe processes a stream of Docs with a default batch_size of 128.

## How to apply it here
- Explain context-dependent labels honestly: the same word can get ORG in one sentence and nothing in another because the ner model scores each sentence's context, not a dictionary.
- For fixed product names, prefer an EntityRuler or SpanRuler over retraining; retraining a small model risks catastrophic forgetting of the original labels.
- If retraining is unavoidable, mix in examples of the original labels and evaluate with entity P/R/F before and after.
- Use incorrect_spans_key when you know specific spans the model keeps getting wrong.
