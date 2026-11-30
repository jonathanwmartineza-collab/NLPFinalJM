# WordNet in NLTK: synsets, relations, similarity and morphy

- Source: Sample usage for wordnet — https://www.nltk.org/howto/wordnet.html (accessed 2026-11-30)
- Publisher: NLTK Project
- Licence: unconfirmed (page says © NLTK Project, see LICENSE.TXT) · Copy in repo: link only

Why this matters for nltk-expert: visitors ask about synonyms, word senses, word similarity and lemmatisation; the NLTK WordNet HOWTO gives the exact API and the reference outputs.

## Key facts
- NLTK WordNet is imported with "from nltk.corpus import wordnet as wn"; wn.synsets('dog') returns several synsets, starting with dog.n.01, frump.n.01, dog.n.03 and cad.n.01.
- WordNet synset names in NLTK follow the pattern lemma.pos.nn, for example dog.n.01, where n is the part of speech and 01 is the sense number.
- NLTK wn.synsets accepts a pos filter: wn.synsets('dog', pos=wn.VERB) returns only chase.v.01; the constants are wn.NOUN, wn.VERB, wn.ADJ and wn.ADV, and adjective satellites use pos 's'.
- An NLTK WordNet synset exposes definition(), examples() and lemmas(); dog.n.01 has the lemmas dog, domestic_dog and Canis_familiaris, and the example "the dog barked all night".
- NLTK WordNet relations on dog.n.01: hypernyms() gives canine.n.02 and domestic_animal.n.01, root_hypernyms() gives entity.n.01, and lowest_common_hypernyms with cat.n.01 gives carnivore.n.01.
- In NLTK WordNet, antonyms, derivationally related forms and pertainyms belong to lemmas, not synsets; calling antonyms() on a synset raises AttributeError, while the first lemma of good.a.01 has the antonym bad.
- NLTK WordNet similarity for dog.n.01 versus cat.n.01: path_similarity about 0.2, lch_similarity about 2.028 and wup_similarity about 0.857.
- NLTK WordNet information-content measures (res, jcn, lin) need an IC file such as wordnet_ic.ic('ic-brown.dat') or 'ic-semcor.dat'; lin_similarity of dog and cat with SemCor IC is about 0.886.
- NLTK WordNet Lin similarity is 2·IC(lcs) / (IC(s1)+IC(s2)), Jiang-Conrath is 1 / (IC(s1)+IC(s2)−2·IC(lcs)), and Leacock-Chodorow is −log(p/2d) with p the path length and d the taxonomy depth.
- NLTK WordNet verb similarity can use a simulated root: hit.v.01 versus slap.v.01 gives wup 0.25, but with simulate_root=False the measures return None.
- NLTK wn.morphy reduces inflected forms to a WordNet base form: dogs to dog, churches to church, aardwolves to aardwolf, abaci to abacus, and denied to deny when pos is VERB.
- NLTK wn.morphy depends on part of speech: morphy('denied', wn.NOUN) finds nothing, so passing the wrong pos silently returns no lemma.
- NLTK WordNet ships WordNet 3.0 by default (wn.get_version() returns 3.0); WordNet 3.1 is available as nltk.corpus.wordnet31, and the two versions differ in some relations.
- NLTK WordNet supports the Open Multilingual Wordnet with ISO-639 language codes loaded lazily; for example lemma_names('ita') of dog.n.01 gives Canis_familiaris and cane.

## How to apply it here
- The NLP Lab module is pinned to punkt_tab, stopwords and vader_lexicon, so check that the WordNet corpus is installed before running WordNet code; otherwise answer from this note and say the live box cannot run it.
- When asked for synonyms, name the synset (sense) first, because WordNet synonyms are per sense, not per word.
- Always pass a part of speech to morphy or the WordNet lemmatiser when it is known.
