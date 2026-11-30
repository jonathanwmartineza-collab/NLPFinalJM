# This website: the NLP Lab (what runs where: NLTK live, spaCy at deploy time)

- Source: NLP Lab — https://nlpfinaljm.netlify.app/nlp (accessed 2026-11-30)
- Publisher: This website
- Licence: MIT · Copy in repo: web/src/pages/NlpPage.tsx

Why this matters: visitors ask how the NLP part of this project works and why each library runs where it does.

## What the NLP Lab shows
- Two Python NLP libraries read the studio's own texts and your questions: NLTK runs live in your browser and also at deploy time; spaCy runs at deploy time on Netlify; each panel is labelled with the library that did the work.
- Panels: Prompt coach, Chat insights, Team agreement map, What each expert knows, Dependency parse, and Words and tone.
- The corpus is the expert profiles (each agent's prompt plus its own knowledge folder, with code blocks and links removed) and the library prompts, with words counted by spaces before tokenizing.
- The Prompt coach uses NLTK on your device and loads with the first click (about 15 MB once).
- Collocations are adjacent word pairs seen 4 or more times, ranked by log-likelihood ratio.
- Tone of each expert's profile is VADER on its mission, personality and example questions; VADER is a rule-based lexicon tuned for social-media text, so words such as "fail" or "risk" pull a profile negative even when the expert is helpful: a low score means cautious wording, not a negative expert.

## How it works
- Deploy time: Netlify installs Python 3.13, NLTK 3.9.4, spaCy 3.8 and en_core_web_sm 3.8.0, then nlp/build_nlp.py analyses the corpus and saves static JSON.
- spaCy uses an EntityRuler placed before the statistical NER so terms like WCAG 2.2, Pyodide and A/B test are recognised, and builds the BM25-weighted topic index the Prompt coach uses.
- Live: the first time you press a button, the browser loads Pyodide (Python compiled to WebAssembly) and NLTK in a background worker and runs nlp/nltk_core.py, the same file the build uses; your text never leaves your device.

## How each panel decides (as the NLP Lab page explains it)
- Prompt coach: NLTK tokenizes your question, flags vague words and hedges from a fixed list, and gives a rule-based clarity score: 5 checks worth 20 points each, minus 5 per hedge; it is a heuristic, not a trained model.
- Prompt coach topics and experts come from a topic index that spaCy built at deploy time from the noun chunks and EntityRuler terms of every expert profile, weighted with BM25; live, a topic phrase matches when all of its Porter-stemmed words (NLTK) appear in your question, so the live matching uses NLTK stems, not spaCy lemmas.
- Topic labels are spaCy noun chunks with nouns lemmatised (without determiners, stopwords, generic house phrases or team names); lemmas only make the labels readable, while stems do the live matching, which lets "accessible" find "accessibility".
- Team agreement map: each expert's main ideas are its most frequent content words (NLTK FreqDist) plus spaCy topic phrases found in its answer; a pair disagrees only when the things they recommend differ, agrees when they recommend the same thing or at least 20% of their main ideas match (Jaccard on Porter stems), and otherwise takes different angles; VADER tone never decides the verdict, it only adds a note when tones differ by 0.5 or more.
- What each expert knows: spaCy's EntityRuler sits before the statistical NER with 232 patterns for the studio's vocabulary (TECH, STANDARD, METHOD and a few names) plus the team roster (113 names and job titles); the small model was trained on news text, so a filter drops entities that are clearly not names, and some technical acronyms are still labelled ORG.
