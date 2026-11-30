# Parametrised tests in pytest

- Source: How to parametrize fixtures and test functions — https://docs.pytest.org/en/stable/how-to/parametrize.html (accessed 2026-11-30)
- Publisher: pytest project (pytest-dev)
- Licence: MIT · Copy in repo: link only

Why this matters for qa-engineer: edge-case tables, such as many inputs to a tokenizer, router or validator with expected outputs, are cleanest as one parametrised test. This page covers the syntax and its traps.

## Key facts
- pytest offers three levels of parametrisation: parametrised fixtures, the @pytest.mark.parametrize marker, and the pytest_generate_tests hook for custom schemes.
- @pytest.mark.parametrize takes a comma-separated string of argument names, such as "test_input,expected", and a list of tuples, running the test once per tuple.
- A failing pytest parametrised case is named by its values in square brackets, for example test_eval[6*9-42], which shows exactly which input failed.
- pytest passes parameter values to tests as-is with no copy, so if one case mutates a list or dict parameter, later cases see the change.
- Applying @pytest.mark.parametrize to a class runs every test method with every argument set.
- Setting pytestmark = pytest.mark.parametrize(...) at module level parametrises every test in that module.
- Stacking several @pytest.mark.parametrize decorators produces the cartesian product; two values of x and two of y give four runs.
- pytest.param(..., marks=pytest.mark.xfail) marks a single parameter set, so one known-bad case is reported as xfailed while the others still pass or fail normally.
- When a pytest parameter list is empty, for example because it was generated dynamically, behaviour is controlled by the empty_parameter_set_mark option, and the test is typically skipped.
- The pytest_generate_tests hook runs at collection time and calls metafunc.parametrize(); unlike most hooks it can live directly in a test module or class.
- Calling metafunc.parametrize more than once with the same parameter name is an error.
- pytest escapes non-ASCII characters in parametrised test IDs by default; turning this off needs a long, deliberately warning-named ini option that may cause bugs.
- The pytest parametrize docs mention subtests as an alternative to parametrisation.

## How to apply it here
- Put every edge case for a pure function in one table: empty string, whitespace, non-ASCII text, very long input, and the expected result for each.
- Use tuples or fresh copies for parameters so no case can leak changes into the next.
- Mark a known bug with pytest.param and xfail plus a reason, rather than deleting the case.
