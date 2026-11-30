# spaCy benchmarks: accuracy and speed of the English pipelines

- Source: Facts & Figures · spaCy Usage Documentation — https://spacy.io/usage/facts-figures (accessed 2026-11-30)
- Publisher: Explosion
- Licence: MIT · Copy in repo: link only

Why this matters for spacy-expert: visitors ask "how accurate is spaCy?" or "should I use the small or the transformer model?"; this page gives the publisher's own benchmark numbers for the English pipelines and how spaCy compares with other NLP libraries.

## Key facts
- spaCy describes itself as a free, open-source Python library for natural language processing designed for production use, supporting 75+ languages with 84 trained pipelines for 25 languages.
- spaCy's own guidance says it does not include specific functionality for language generation; its focus is processing text and extracting information from it.
- spaCy's own guidance says it is not a research library and is probably not a good choice if the goal is writing papers and running benchmarks.
- spaCy benchmark: en_core_web_trf (spaCy v3) scores 95.1 parser, 97.8 tagger and 89.8 NER on the OntoNotes 5.0 development set (full pipeline accuracy).
- spaCy benchmark: en_core_web_lg (spaCy v3) scores 92.0 parser, 97.4 tagger and 85.5 NER on the OntoNotes 5.0 development set, against 91.9, 97.2 and 85.5 for en_core_web_lg in spaCy v2.
- spaCy NER comparison: spaCy RoBERTa (2020) reaches 89.8 on OntoNotes and 91.6 on CoNLL-2003, against Stanza at 88.8 and 92.1 and Flair at 89.7 and 93.1.
- spaCy dependency parsing comparison on the Penn Treebank: spaCy RoBERTa (2020) reaches UAS 95.1 and LAS 93.7, below the best research parsers listed at UAS 97.4 / LAS 96.3 and UAS 97.2 / LAS 95.7.
- spaCy speed benchmark (10,000 Reddit comments, words per second): en_core_web_lg processes 10,014 WPS on CPU and 14,954 WPS on GPU.
- spaCy speed benchmark: en_core_web_trf processes 684 WPS on CPU and 3,768 WPS on GPU, so the transformer pipeline is about 15 times slower than en_core_web_lg on CPU.
- In the same spaCy speed benchmark, Stanza en_ewt runs at 878 WPS CPU / 2,180 GPU, Flair at 323 / 1,184 and UDPipe english-ewt-ud-2.5 at 1,101 WPS on CPU.
- spaCy describes its CPU-optimised pipelines as less accurate than the transformer pipelines but much cheaper to run.
- spaCy v3.0 introduced transformer-based pipelines, which the docs describe as bringing accuracy up to the state of the art.

## How to apply it here
- Quote the benchmark with its model name, corpus and split: an "NER 85.5" figure is en_core_web_lg on OntoNotes 5.0 dev, not a promise for other text.
- For a build-time job on a CPU-only build server, the sm or lg CPU pipelines are the practical choice; the trf pipeline trades roughly 15x CPU speed for about 4 NER points.
- The small en_core_web_sm pipeline is not in this table; use its own release-page scores when asked about it.
- Benchmarks on news-style corpora overstate accuracy on short technical prompts; measure on your own gold examples.
