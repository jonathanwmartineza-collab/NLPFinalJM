# Knowledge index: spacy-expert

Read this index first, then the notes that fit the task. Name the notes you used in your answer.

## Quick reference
- spaCy runs at build time only (not in Pyodide); requirements.txt pins `spacy==3.8.18` and the en_core_web_sm 3.8.0 wheel URL.
- en_core_web_sm 3.8.0: 12 MB, MIT, 18 OntoNotes NER labels, entity F 84.33 on its own eval data.
- EntityRuler: `nlp.add_pipe("entity_ruler", before="ner", config={"phrase_matcher_attr": "LOWER", "overwrite_ents": True})`, then `ruler.from_disk("nlp/patterns.jsonl")`: 107 phrase patterns `{label, pattern, id}` with custom labels TECH (54), METHOD (29), STANDARD (24); longer match wins.
- After ner, the ruler skips overlaps unless `overwrite_ents=True`.
- Noun chunks and sentences need the parser; never exclude it.
- Emit JSON and draw in React; do not inject displaCy HTML (XSS risk per spaCy docs).
- Batch with `nlp.pipe(texts)`; keep `n_process=1` on Netlify.

## Notes
- [spaCy pipelines, en_core_web_sm and installing models](pipeline-and-model.md): versions, components, labels, accuracy, wheel install, add_pipe, nlp.pipe. Read before changing requirements or the pipeline.
- [Named entities and the EntityRuler in spaCy](ner-and-entityruler.md): doc.ents, ruler config, placement, patterns, JSON shape. Read for the entities panel and patterns file.
- [Dependency parse, noun chunks and displaCy](parse-noun-chunks-displacy.md): token.dep_/head/children, noun_chunks, displaCy options and the safe-rendering rule. Read for topics and parse panels.
- [spaCy Matcher: token patterns, operators and match results](matcher-token-patterns.md): Writing token-level Matcher patterns with operators and match callbacks.
- [spaCy PhraseMatcher for large terminology lists](phrasematcher-terminology-lists.md): Matching long term lists or gazetteers efficiently with PhraseMatcher.
- [spaCy SpanRuler: rule-based spans and entities](spanruler-overlapping-spans.md): Adding rule-based spans or entities, including overlapping ones, with SpanRuler.
- [How spaCy's statistical NER component works and where it fails](entityrecognizer-statistical-ner.md): Understanding or debugging the statistical NER component and its limits.
- [Training a spaCy pipeline: config.cfg, data and metrics](training-config-and-data.md): Training a custom pipeline: config.cfg, .spacy data and evaluation metrics.
- [spaCy benchmarks: accuracy and speed of the English pipelines](benchmarks-accuracy-speed.md): Choosing between English pipelines by accuracy and speed figures.
- [spaCy Token attributes: text, tags, entities and the parse tree](token-attributes-reference.md): Looking up Token attributes such as lemma, tags, entities and heads.
- [spaCy command line: validate, convert, debug, train and benchmark](cli-commands-debug-benchmark.md): Using spacy CLI commands to validate, convert, debug, train or benchmark.
- [spaCy 101: tokenizer, annotations, vocab and similarity](spacy-101-core-concepts.md): Explaining spaCy basics: tokenizer, Doc, Vocab, pipeline and similarity.
- [spaCy DependencyMatcher: matching patterns in the parse tree](dependencymatcher-tree-patterns.md): Matching relations in the dependency parse with DependencyMatcher.
- [NLP final architecture](../_shared/nlp-final-architecture.md): where each part runs, file map, owners.

Maintained by the knowledge-curator (source-notes skill). Last reviewed 2026-11-30.
