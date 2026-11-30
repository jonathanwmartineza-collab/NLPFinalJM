# NLTK TweetTokenizer for casual and social-media text (nltk.tokenize.casual)

- Source: nltk.tokenize.casual module — https://www.nltk.org/api/nltk.tokenize.casual.html (accessed 2026-11-30)
- Publisher: NLTK Project
- Licence: unconfirmed (NLTK Project documentation; page states no licence) · Copy in repo: link only

Why this matters for nltk-expert: visitors paste chatty text with emoticons, hashtags and stretched words; the standard word tokenizer splits these badly, and VADER scores emoticons and repeated punctuation, so the casual tokenizer matters for sentiment questions.

## Key facts
- NLTK nltk.tokenize.casual provides a Twitter-aware tokenizer built from a tuple of regular expressions (REGEXPS) compiled into one pattern, WORD_RE, which tokenize() applies with findall.
- NLTK TweetTokenizer takes four options: preserve_case (default True), reduce_len (default False), strip_handles (default False) and match_phone_numbers (default True).
- NLTK TweetTokenizer with preserve_case=False lowercases every token except emoticons, so ":-P" keeps its capital P.
- NLTK TweetTokenizer with reduce_len=True shortens any character repeated three or more times to exactly three, so "waaaaayyyy" becomes "waaayyy".
- NLTK TweetTokenizer with strip_handles=True removes user handles such as @remy before tokenizing.
- NLTK TweetTokenizer keeps emoticons and hashtags as single tokens: ":-)", ":-P", "<3" and "#dummysmiley" each stay whole, and arrows such as "->" and "<--" stay whole too.
- NLTK TweetTokenizer splits repeated exclamation marks into separate "!" tokens, and with reduce_len=True a run of six becomes three.
- NLTK casual_tokenize(text, preserve_case=True, reduce_len=False, strip_handles=False, match_phone_numbers=True) is a one-call wrapper around TweetTokenizer with the same options.
- NLTK nltk.tokenize.casual also exposes the helpers reduce_lengthening(text) and remove_handles(text) for use on their own.
- NLTK TweetTokenizer has a secondary regex, PHONE_WORD_RE, beside WORD_RE; the match_phone_numbers option controls whether tokenize() looks for phone numbers.

## How to apply it here
- Use TweetTokenizer for word counts on chat or social text so emoticons and hashtags are counted as words, not punctuation fragments.
- Do not lowercase or reduce text before VADER scoring; VADER reads capitals and repeated punctuation, so tokenizer options belong only to counting.
- State the tokenizer and its options next to any count, since reduce_len changes type counts.
