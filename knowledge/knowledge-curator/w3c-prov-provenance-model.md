# Recording provenance: the W3C PROV model in plain terms

- Source: PROV Model Primer (W3C Working Group Note, 30 April 2013) — https://www.w3.org/TR/prov-primer/ (accessed 2026-11-30)
- Publisher: W3C Provenance Working Group
- Licence: proprietary (publisher's terms; W3C copyright with W3C document use rules) · Copy in repo: link only

Why this matters for knowledge-curator: every answer on the site must say where it came from; PROV gives precise words for that chain (a note was derived from a page, a bullet was quoted from a source, a note is a revision of an older note) so provenance can be recorded consistently.

## Key facts
- The W3C PROV primer defines the provenance of digital objects as their origins, and a provenance record describes the entities and activities involved in producing, delivering or influencing an object.
- The W3C PROV primer lists uses of provenance: understanding how data was collected, determining ownership and rights, judging whether to trust information, checking a process met requirements, and reproducing how something was generated.
- The W3C PROV primer says provenance records are metadata, but not all metadata are provenance; an image's size is metadata that is not provenance.
- In W3C PROV, an entity is any physical, digital, conceptual or other thing, such as a web page, a chart or a spellchecker, and different versions or views of one document can be separate entities.
- In W3C PROV, an activity is how entities come into existence or change into new entities, and activities use entities (prov:used) and generate entities (prov:wasGeneratedBy).
- In W3C PROV, an agent is a person, software, organisation or other thing that bears some responsibility for an activity (prov:wasAssociatedWith), and an agent may act on behalf of another agent (prov:actedOnBehalfOf).
- In W3C PROV, prov:wasAttributedTo states that an entity is attributed to an agent, a shorthand for saying the agent was responsible for the activity that generated it.
- In W3C PROV, an entity was derived (prov:wasDerivedFrom) from another when its existence, content or characteristics are at least partly due to the other, for example a chart derived from its data.
- W3C PROV specialised derivations include prov:wasRevisionOf, where each revision is a new entity, and prov:wasQuotedFrom, for a quotation taken from a document.
- In W3C PROV, prov:specializationOf links one version (such as version 1 of a web page) to the thing in general, and prov:alternateOf links two descriptions of the same thing, such as two versions of one page.
- W3C PROV relation names are written in the past tense because provenance describes how things were created or delivered.
- W3C PROV roles describe the part an entity or agent played in an activity; PROV defines no particular roles because roles are application specific.
- W3C PROV lets records be partial and lets distributed records from different parties be combined using URIs and namespaces.
- W3C PROV supports provenance of provenance through a bundle, an entity grouping provenance assertions, so someone can state who made and stands by a provenance record.

## How to apply it here
- Treat each note as an entity derived from one source page, and each bullet as derived from that page; the Source line with its access date is the minimal provenance record.
- When a note is rewritten, keep the old file's history and describe the new note as a revision, so answers citing the earlier version can be traced.
- Mark a quoted phrase as a quotation of its source, which is PROV's wasQuotedFrom in everyday form.
- Record the agent too: which curator or tool read the page and when, so responsibility for a claim is clear.
