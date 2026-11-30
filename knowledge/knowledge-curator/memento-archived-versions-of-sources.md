# Citing a page as it was: Memento (RFC 7089) and archived versions

- Source: RFC 7089: HTTP Framework for Time-Based Access to Resource States -- Memento — https://www.rfc-editor.org/rfc/rfc7089 (accessed 2026-11-30)
- Publisher: RFC Editor (Independent Submission, Informational, December 2013)
- Licence: proprietary (publisher's terms; IETF Trust copyright under BCP 78 and the IETF Trust Legal Provisions) · Copy in repo: link only

Why this matters for knowledge-curator: web pages change after a note cites them; Memento gives the vocabulary and mechanism for pointing at the state a page had on a given date, which is how a curator handles link rot and "the page says something different now".

## Key facts
- RFC 7089 Memento is an HTTP-based framework that bridges the present and past Web by giving access to representations of prior states of a resource through datetime negotiation and TimeMaps.
- RFC 7089 is an Informational RFC from the Independent Submission stream, not an Internet Standards Track specification.
- In RFC 7089, an Original Resource (URI-R) is a resource that exists or used to exist and whose prior states may need to be accessed.
- In RFC 7089, a Memento (URI-M) is a resource that encapsulates the state an Original Resource had at a time T, and one Original Resource can have several Mementos.
- In RFC 7089, a TimeGate (URI-G) is a resource that supports datetime negotiation to reach prior states of an Original Resource, and a TimeMap (URI-T) lists the URIs of an Original Resource's Mementos.
- RFC 7089 says Mementos exist in Web archives, content management systems and revision control systems; its examples include web archive captures, wiki page revisions and dated W3C draft URLs.
- The RFC 7089 Accept-Datetime request header asks a TimeGate for the state of an Original Resource at a stated datetime, for example "Thu, 31 May 2007 20:35:00 GMT".
- The RFC 7089 Memento-Datetime response header marks a response as a prior state and gives that state's datetime; its presence is a promise that the reflected state will no longer change.
- RFC 7089 requires Accept-Datetime and Memento-Datetime values in the RFC 1123 date format and always in GMT.
- RFC 7089 says a TimeGate signals datetime negotiation with a Vary header that includes accept-datetime.
- RFC 7089 defines the link relation types "original", "timegate", "timemap" and "memento"; responses from a TimeGate or a Memento must include exactly one "original" link.
- RFC 7089 notes that a TimeMap link may carry "from" and "until" attributes giving the time span its listed Mementos cover.

## How to apply it here
- The access date on every Source line is what makes a Memento-style lookup possible later: it says which state of the page the note describes.
- When a cited page has changed, compare the note with an archived capture from near the access date before marking the note stale.
- Prefer versioned or dated URLs (for example a W3C dated draft) when a publisher offers them, because those URLs are themselves fixed states.
- Never quietly replace a source with an archive copy; record both the original URL and the archived one, with dates.
