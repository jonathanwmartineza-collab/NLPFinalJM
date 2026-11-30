# spaCy command line: validate, convert, debug, train and benchmark

- Source: Command Line Interface · spaCy API Documentation — https://spacy.io/api/cli (accessed 2026-11-30)
- Publisher: Explosion
- Licence: MIT · Copy in repo: link only

Why this matters for spacy-expert: most "my pipeline is broken" or "how good is my model" questions are answered fastest with the right spaCy CLI command; this note lists the commands and flags that matter for a build-time pipeline.

## Key facts
- The spacy download command finds the best-matching compatible pipeline version and installs it with pip; download --direct skips compatibility checks and needs the exact versioned name, such as en_core_web_sm-3.0.0.
- The spacy download --sdist flag (v3.0+) fetches the .tar.gz source package instead of the default pre-built binary wheel, and extra pip options such as --no-deps are passed through to pip install.
- The spacy info command prints the installation, pipelines and setup; info --markdown formats it for bug reports, and info --url (v3.5.0+) prints the download URL of the newest compatible version of a named pipeline.
- The spacy validate command checks every installed pipeline package against the installed spaCy version and should be run after upgrading spaCy, because it shows outdated packages and the update command.
- The spacy convert command turns input files into the binary DocBin .spacy training format; converters include auto (default), json (v2.x format), conllu, ner/conll (CoNLL 2003 style, token first and NER tag last) and iob (word|B-ENT per token).
- The spacy debug config command builds and validates every object in a config.cfg; --show-functions lists registered functions with module and line, and --show-variables shows resolved ${...} values including CLI overrides.
- The spacy debug data command analyses training and development data and reports problems such as invalid entity annotations, cyclic dependencies and labels with too little data.
- The spacy debug diff-config command shows how a config differs from spaCy's defaults or from another config file, and debug profile reports which functions take the most time in a pipeline.
- The spacy train command saves both the best model across all epochs and the final pipeline; --code imports a Python file to register custom functions, and --gpu-id defaults to -1 (CPU).
- The spacy evaluate command is superseded by spacy benchmark accuracy (v3.5+) and remains only as an alias for compatibility.
- The spacy benchmark accuracy command scores a pipeline on .spacy data; --output writes metrics to JSON, --displacy-path renders sample parses (default limit 25), --per-component (v3.6) keys scores by component, and --spans-key defaults to "sc".
- The spacy benchmark accuracy --gold-preproc flag uses gold sentences and tokens, which helps alignment but may reduce runtime accuracy through train/test skew.
- The spacy benchmark speed command reports words per second with a 95% confidence interval, after 3 warm-up iterations by default, over 50 batches by default.
- The spacy apply command (v3.5+) runs a pipeline over .spacy, .jsonl (text key "text" by default) or plain-text files and saves a DocBin, with --batch-size and --n-process both defaulting to 1.

## How to apply it here
- Run spacy validate in the build after any spaCy upgrade, so a model built for an older minor version fails early.
- Use spacy info --url when pinning a model wheel URL in requirements, instead of guessing the release path.
- Run spacy debug data before any training run; most poor NER results start with bad or too few annotations.
- Report model quality with spacy benchmark accuracy --output metrics.json so the numbers are reproducible.
