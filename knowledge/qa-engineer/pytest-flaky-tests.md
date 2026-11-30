# Flaky tests: causes and remedies (pytest guidance)

- Source: Flaky tests — https://docs.pytest.org/en/stable/explanation/flaky.html (accessed 2026-11-30)
- Publisher: pytest project (pytest-dev)
- Licence: MIT · Copy in repo: link only

Why this matters for qa-engineer: the agent's rule is that a flaky test is a defect to log and quarantine, never to hide. This page gives the usual root causes and the tools for finding them; the causes apply to any test runner, not only pytest.

## Key facts
- A flaky test fails intermittently and seems non-deterministic: it sometimes passes and sometimes fails, for no clear reason.
- The pytest docs say flaky tests are especially harmful when CI requires all tests to pass, because developers stop trusting results and may overlook real failures.
- A common cause of flaky tests is uncontrolled system state; higher-level tests depend on more state, so they are more likely to be flaky.
- Test-ordering problems cause flaky tests: a test that does not clean up after itself, or that depends on data from an earlier test, may fail when tests run in parallel or another order.
- Tests that modify global state usually cannot run in parallel, which shows up as flakiness under pytest-xdist.
- Overly strict assertions on floating-point values or timing cause flaky tests; pytest.approx() allows a tolerance for floating-point comparisons.
- pytest itself is single-threaded, and pytest-xdist uses processes, not threads; tests that start threads should wait for them, and pytest.raises() and pytest.warns() are not thread-safe.
- Marking a flaky test xfail with strict=False is a manual quarantine that keeps the build green, and the pytest docs warn it is risky to leave in place permanently.
- The PYTEST_CURRENT_TEST environment variable helps find which test got stuck during a hanging run.
- Plugins for rerunning failed tests include pytest-rerunfailures, pytest-replay for reproducing CI failures locally, and pytest-flakefinder.
- pytest-randomly and pytest-random-order shuffle test order to expose hidden dependencies between tests.
- Other remedies for flaky tests: split unit and integration suites and gate CI on the unit suite, capture screenshots or video on UI failures, or delete or rewrite the test at a lower level.
- The pytest flaky-tests page lists research on the topic, including DeFlaker (ICSE 2018) for automatic flaky test detection and a 2021 TOSEM survey of flaky tests.

## How to apply it here
- When a test flips between runs, rerun it in isolation and in random order to separate state problems from timing problems.
- Quarantine with a reason, an owner and a ticket; a quarantined test is reported as NOT RUN, never as a pass.
- Replace fixed sleeps and exact float or timing checks with waits and tolerances.
