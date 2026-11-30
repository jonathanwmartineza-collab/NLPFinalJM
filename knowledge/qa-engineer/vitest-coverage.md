# Code coverage with Vitest (v8 and istanbul)

- Source: Coverage (Vitest guide, v5.1.2) — https://vitest.dev/guide/coverage (accessed 2026-11-30)
- Publisher: Vitest project (VoidZero)
- Licence: MIT · Copy in repo: link only

Why this matters for qa-engineer: coverage shows which code the unit tests never touch, which guides risk-based test planning. Coverage is a map of gaps, not proof of correctness.

## Key facts
- Vitest supports two coverage providers: v8 (native, the default) and istanbul (instrumented), chosen with the test.coverage.provider option.
- Vitest coverage needs a support package: @vitest/coverage-v8 or @vitest/coverage-istanbul; Vitest offers to install the matching one when coverage is first started.
- Vitest coverage is turned on with the --coverage CLI flag, for example vitest run --coverage, or with coverage.enabled: true in vitest.config.ts.
- By default Vitest coverage reports only files imported during the test run; set coverage.include to a source pattern such as src/**/*.{ts,tsx} to show untested files too.
- Vitest coverage.exclude is applied on top of coverage.include to drop specific files from the coverage report.
- The Vitest v8 coverage provider collects data at runtime through node:inspector, or the Chrome DevTools Protocol in browsers, with no pre-transpile step.
- Since Vitest v3.2.0, v8 coverage uses AST-based remapping, which the docs say produces reports identical to Istanbul's.
- The Vitest v8 provider is usually faster and lighter than istanbul, but does not work where V8 is absent, such as Firefox, Bun or Cloudflare Workers.
- The Vitest istanbul provider instruments code before running it, works on any JavaScript runtime, and can be limited to specific files, but is usually slower and uses more memory.
- Vitest code can be excluded from coverage with comment hints such as /* v8 ignore next */ or /* istanbul ignore next */, including start and stop forms.
- Because esbuild strips TypeScript comments, Vitest coverage hints need a -- @preserve suffix, which may leave the hint in production builds.
- The Vitest html coverage reporter is enabled by default, supports light, dark and legacy themes, and integrates with Vitest UI along with html-spa and lcov.
- When Vitest detects an AI coding agent and the text reporter is active, it hides fully covered files with skipFull and adds the text-summary reporter.
- Vitest coverage thresholds are configured in the Coverage Config Reference, not in the coverage guide page.

## How to apply it here
- Set coverage.include to the source folders so untested modules appear as 0% instead of being invisible.
- Use coverage to find untested risky paths (errors, storage, safety filters), then write behaviour tests for them; do not chase a percentage.
- Record the coverage command and summary lines as evidence, and treat an ignore hint as something a reviewer must justify.
