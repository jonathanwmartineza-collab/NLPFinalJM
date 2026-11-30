"""Writes knowledge/_library/english-common.txt: everyday English words for grounded-answer retrieval.

The chat (web/src/ai/kb.ts) uses this list to tell everyday words ("boss", "Friday", "three") from the topic of a
question. A question whose only matches are everyday words is not covered by the notes. Words that the knowledge
base uses far more than ordinary English does ("button", "token", "contrast") are topic words, so they are left out.

Dev-only: needs `pip install wordfreq` (code Apache-2.0, word list data CC BY-SA 4.0) and a built knowledge base
(`node scripts/build-team.mjs`). Run: python3 scripts/everyday-words.py
"""
import json
import pathlib
import re
from collections import Counter

from wordfreq import top_n_list, word_frequency

ROOT = pathlib.Path(__file__).resolve().parent.parent
KB = ROOT / "web" / "public" / "kb"
TOP, RATIO = 5000, 4.0

counts = Counter()
for f in KB.glob("*.json"):
    if f.name.startswith("_"):
        continue
    for _, text in json.loads(f.read_text())["passages"]:
        counts.update(re.findall(r"[a-z]+", text.lower()))
total = sum(counts.values())

everyday = []
for w in top_n_list("en", TOP):
    if not re.fullmatch(r"[a-z]{3,}", w):
        continue
    # Keyness: how much more often the knowledge base uses the word than English at large.
    if counts[w] / total > RATIO * word_frequency(w, "en"):
        continue
    everyday.append(w)

head = (f"# {len(everyday)} everyday English words: the top {TOP} of wordfreq 3.1.1 (word list data CC BY-SA 4.0), minus words the\n"
        f"# knowledge base uses over {RATIO:g}x more than English does. Made by scripts/everyday-words.py; see knowledge/_library/README.md.\n")
(ROOT / "knowledge" / "_library" / "english-common.txt").write_text(head + "\n".join(everyday) + "\n")
print(len(everyday), "everyday words")
