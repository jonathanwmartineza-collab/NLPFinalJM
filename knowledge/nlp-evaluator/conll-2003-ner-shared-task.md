# CoNLL-2003 NER shared task: entity types, data, exact-match F1 and baselines

- Source: Introduction to the CoNLL-2003 Shared Task: Language-Independent Named Entity Recognition — https://aclanthology.org/W03-0419.pdf (accessed 2026-11-30)
- Publisher: Association for Computational Linguistics (ACL Anthology)
- Licence: CC BY-NC-SA 3.0 (ACL Anthology statement for papers before 2016) · Copy in repo: link only

Why this matters for nlp-evaluator: grading named-entity output needs a standard scoring rule; CoNLL-2003 defined the exact-match entity F1 that most NER benchmarks still use.

## Key facts
- CoNLL-2003 annotates four entity types: PER (persons), ORG (organisations), LOC (locations) and MISC (other names such as nationalities and events).
- CoNLL-2003 covers English (Reuters news, August 1996 to August 1997) and German (Frankfurter Rundschau text from the ECI Multilingual Text Corpus).
- The CoNLL-2003 English data has 14,987 training sentences (203,621 tokens), 3,466 development sentences and 3,684 test sentences (46,435 tokens).
- The CoNLL-2003 English test set holds 1,668 LOC, 702 MISC, 1,661 ORG and 1,617 PER entities.
- CoNLL-2003 files have four space-separated columns per token: word, POS tag, chunk tag and entity tag, with a blank line between sentences.
- CoNLL-2003 entity tags use O for outside, I-XXX for inside, and B-XXX only on the first word of a second entity directly following one of the same type.
- CoNLL-2003 assumes entities are non-recursive and non-overlapping.
- CoNLL-2003 precision is the share of entities found by a system that are correct; recall is the share of entities in the gold data that the system found.
- CoNLL-2003 counts an entity as correct only on an exact match with the gold entity, so a partly right span or a wrong type both count as errors.
- CoNLL-2003 scores with F-beta = (β²+1)·P·R / (β²·P + R) and β = 1, the harmonic mean of precision and recall.
- CoNLL-2003 baseline F1 was 59.61 for English and 30.30 for German; the best of 16 systems reached 88.76 for English and 72.41 for German.
- CoNLL-2003 majority-vote combination of systems reached F1 90.30 for English, a 14% error reduction over the best single system.
- CoNLL-2003 reports that eleven of sixteen teams used external resources, all of them gazetteers, and that using unannotated data gave around 5% improvement.

## How to apply it here
- Grade NER rows by exact span and exact label, as CoNLL-2003 does; report partial-span matches separately, never as passes.
- Report precision, recall and F1 per label as well as overall, because labels like MISC behave very differently from PER.
- Labels from a different scheme (for example spaCy's GPE or NORP) must be mapped explicitly before comparing with CoNLL-style gold data.
