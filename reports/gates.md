# Quality gates

Run: 2026-11-30T13:56Z on commit 36567e0

## Team validation: PASS

```
$ node scripts/validate-team.mjs
validate-team: 36 agents OK, 49 skills present, descriptions 11309 chars
```

## Generate team data (team.json, lite prompts, version): PASS

```
$ bash -c node scripts/build-team.mjs && node scripts/stamp-version.mjs
validate-team: 36 agents OK, 49 skills present, descriptions 11309 chars
build-team: 36 agents, 12 library prompts; largest lite prompt 1197 chars; knowledge base 26668 cited passages (fewest 175 per agent)
version.json → 36567e0 (local)
```

## Skills check: PASS

```
$ node scripts/check-skills.mjs
check-skills: 49 skills OK
```

## NLP build: NLTK + spaCy to static JSON: FAIL

```
$ python3 nlp/build_nlp.py
Traceback (most recent call last):
  File "/home/user/nlpfinal/nlp/build_nlp.py", line 238, in <module>
    main()
    ~~~~^^
  File "/home/user/nlpfinal/nlp/build_nlp.py", line 212, in main
    nltk_setup()
    ~~~~~~~~~~^^
  File "/home/user/nlpfinal/nlp/build_nlp.py", line 105, in nltk_setup
    import nltk
ModuleNotFoundError: No module named 'nltk'
```

## NLP tests (pytest: NLTK core, spaCy gold, build output): FAIL

```
$ python3 -m pytest -q tests/python
Hint: make sure your test modules/packages have valid Python names.
Traceback:
/usr/lib/python3.13/importlib/__init__.py:88: in import_module
    return _bootstrap._gcd_import(name[level:], package, level)
           ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
tests/python/test_routing_and_insights.py:10: in <module>
    import nltk
E   ModuleNotFoundError: No module named 'nltk'
=========================== short test summary info ============================
ERROR tests/python/test_agreement_quality.py
ERROR tests/python/test_nltk_core.py
ERROR tests/python/test_nltk_edge_cases.py
ERROR tests/python/test_routing_and_insights.py
!!!!!!!!!!!!!!!!!!! Interrupted: 4 errors during collection !!!!!!!!!!!!!!!!!!!!
4 errors in 0.16s
```

## Type check: PASS

```
$ npx tsc -p tsconfig.json --noEmit

```

## Unit tests (Vitest): PASS

```
$ npx vitest run

 RUN  v5.1.1 /home/user/nlpfinal


 Test Files  12 passed (12)
      Tests  84 passed (84)
   Start at  13:56:24
   Duration  2.20s (tests 76%, import 18%, transform 4%, worker 1%)

    Isolate  12 workers spawned · ~93ms startup each (spawn + environment, per file)
             at least ~278ms faster with isolate: false — reuses workers across files instead of one per file
```

## Production build: PASS

```
$ npm run build
rendering chunks...
computing gzip size...
web/dist/assets/nltk.worker-XyE1pPJT.js      2.55 kB
web/dist/index.html                          2.62 kB │ gzip:     1.20 kB
web/dist/assets/worker-HJiqo6PJ.js       6,124.96 kB
web/dist/assets/index-0iaMon47.css          46.31 kB │ gzip:     9.90 kB
web/dist/assets/index-DWnmkRNp.js          686.62 kB │ gzip:   219.20 kB
web/dist/assets/lib-DbM4P1Ls.js          6,139.64 kB │ gzip: 2,194.24 kB

[plugin builtin:vite-reporter] 
(!) Some chunks are larger than 500 kB after minification. Consider:
- Using dynamic import() to code-split the application
- Use build.rolldownOptions.output.codeSplitting to improve chunking: https://rolldown.rs/reference/OutputOptions.codeSplitting
- Adjust chunk size limit for this warning via build.chunkSizeWarningLimit.
✓ built in 1.21s
```

## Initial JS budget (<= 250 KB gzip, WebLLM lazy): PASS

```
$ bash -c f=$(grep -o "assets/index-[^\"]*\.js" web/dist/index.html | head -1); s=$(gzip -c "web/dist/$f" | wc -c); echo "$f gzip $s bytes"; grep -q "web-llm\|CreateWebWorkerMLCEngine" web/dist/index.html && { echo "WebLLM in entry HTML"; exit 1; }; [ "$s" -le 256000 ]
assets/index-DWnmkRNp.js gzip 216642 bytes
```

## End-to-end + axe (Playwright, mock engine): FAIL

```
$ npx playwright test --reporter=line
    [chrome] › tests/e2e/site.spec.ts:256:5 › axe: no serious or critical issues on /studio (dark) ─
    [chrome] › tests/e2e/site.spec.ts:256:5 › axe: no serious or critical issues on /library (light) 
    [chrome] › tests/e2e/site.spec.ts:256:5 › axe: no serious or critical issues on /library (dark) 
    [chrome] › tests/e2e/site.spec.ts:256:5 › axe: no serious or critical issues on /nlp (light) ───
    [chrome] › tests/e2e/site.spec.ts:256:5 › axe: no serious or critical issues on /nlp (dark) ────
    [chrome] › tests/e2e/site.spec.ts:256:5 › axe: no serious or critical issues on /resources (light) 
    [chrome] › tests/e2e/site.spec.ts:256:5 › axe: no serious or critical issues on /resources (dark) 
    [chrome] › tests/e2e/site.spec.ts:256:5 › axe: no serious or critical issues on /guide (light) ─
    [chrome] › tests/e2e/site.spec.ts:256:5 › axe: no serious or critical issues on /guide (dark) ──
    [chrome] › tests/e2e/site.spec.ts:256:5 › axe: no serious or critical issues on /privacy (light) 
    [chrome] › tests/e2e/site.spec.ts:256:5 › axe: no serious or critical issues on /privacy (dark) 
    [chrome] › tests/e2e/site.spec.ts:267:1 › axe: a generated page passes in light and dark ───────
    [chrome] › tests/e2e/site.spec.ts:281:1 › axe: every Studio block and palette passes in light and dark (rendered directly) 
    [chrome] › tests/e2e/site.spec.ts:301:1 › NLP Lab: panels load with NLTK and spaCy labels ──────
    [chrome] › tests/e2e/site.spec.ts:316:1 › NLP Lab: the live NLTK prompt coach returns a result ─
```

## No server AI, secrets or private-edition links in the bundle: PASS

```
$ bash -c ! grep -rlE "[^A-Za-z0-9.]/api/|sk-ant-|ANTHROPIC_API_KEY|APP_PASSWORD|SESSION_SECRET|brainyapp-stud[i]o" web/dist --include=*.html --include=index-*.js && echo "clean: no relative /api/ calls, secrets or private-edition links in web/dist (external docs such as spacy.io/api/ are allowed)"
clean: no relative /api/ calls, secrets or private-edition links in web/dist (external docs such as spacy.io/api/ are allowed)
```

## No bare wildcard in the CSP: PASS

```
$ bash -c c=$(grep -o "Content-Security-Policy\" content=\"[^\"]*" web/index.html); echo "$c"; ! echo "$c" | grep -qE "(^|[ ;])\*( |;|$)|https://\*( |;|$)"
Content-Security-Policy" content="default-src 'self'; script-src 'self' 'wasm-unsafe-eval' https://cdn.jsdelivr.net; worker-src 'self' blob:; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self' https://huggingface.co https://*.huggingface.co https://*.hf.co https://raw.githubusercontent.com https://cdn.jsdelivr.net; frame-src 'self'; media-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'
```

## Dependency audit (production): PASS

```
$ npm audit --omit=dev --audit-level=high
found 0 vulnerabilities
```

