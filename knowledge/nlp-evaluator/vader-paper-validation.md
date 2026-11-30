# How VADER was validated: lexicon ratings, measured heuristics and benchmark results

- Source: VADER: A Parsimonious Rule-based Model for Sentiment Analysis of Social Media Text (ICWSM 2014) — https://ojs.aaai.org/index.php/ICWSM/article/download/14550/14399/18068 (accessed 2026-11-30)
- Publisher: AAAI (Proceedings of the International AAAI Conference on Web and Social Media)
- Licence: unconfirmed (no licence stated in the text read) · Copy in repo: link only

Why this matters for nlp-evaluator: visitors ask how anyone knows the sentiment scores are right; the original VADER paper shows how the lexicon and rules were validated against human raters, which is the evidence behind the ±0.05 thresholds.

## Key facts
- The VADER lexicon started from over 9,000 candidate features (words from LIWC, ANEW and GI plus emoticons, acronyms such as LOL and slang such as "meh"), each rated by ten independent human raters, over 90,000 ratings in total.
- VADER raters scored each feature from −4 (extremely negative) to +4 (extremely positive); features were kept only with a non-zero mean and a standard deviation below 2.5, leaving just over 7,500 features.
- VADER lexicon examples: "okay" 0.9, "good" 1.9, "great" 3.1, "horrible" −2.5, the frown ":(" −2.2, and "sucks" −1.5.
- VADER raters on Amazon Mechanical Turk had to score 80% or more on a reading test and 90% or more in sentiment-rating training, and each batch of 25 items hid five gold items to catch careless raters.
- VADER's five heuristics: exclamation marks raise intensity, ALL-CAPS emphasis raises intensity, degree modifiers raise or lower it, "but" shifts weight to the clause after it, and checking the three words before a sentiment word catches nearly 90% of negations.
- The VADER paper measured an exclamation mark (versus a full stop) raising rated intensity by a mean of 0.291 (95% CI 0.261 to 0.322), and ALL-CAPS by a mean of 0.733; all differences were significant beyond 0.001.
- The VADER rule for "but" reduces the sentiment of text before the conjunction by 50% and increases the text after it by 50%.
- VADER ground truth came from 20 trained raters on four corpora: 4,200 tweets, 10,605 movie-review snippets, 3,708 product-review snippets and 5,190 New York Times editorial snippets.
- The VADER paper classifies with thresholds of −0.05 and +0.05 on the normalised score between −1 and 1, giving positive, neutral and negative classes.
- On tweets, VADER correlated with the 20-rater mean at r = 0.881, close to individual humans at 0.888, and scored 3-class F1 0.96 versus 0.84 for individual human raters.
- VADER was much weaker outside social media: 3-class F1 was 0.61 on movie reviews, 0.63 on product reviews and 0.55 on editorials, while individual humans scored 0.92, 0.85 and 0.65.
- The VADER paper found VADER matched or beat Naive Bayes, Maximum Entropy and SVM models across domains in three of four cases, and applying its rules to other lexicons raised mean r by 5.2% and mean F1 by 2.1%.

## How to apply it here
- Grade VADER labels with exactly the paper's ±0.05 thresholds, and test each heuristic (punctuation, caps, booster, "but", negation) with its own gold sentence.
- Expect lower agreement on long, formal text than on short social text; do not treat that as a bug in the pipeline.
- Cite the tweet F1 of 0.96 only for social-media-style text, never as VADER's accuracy on every domain.
