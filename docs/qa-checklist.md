# QA & Pull Request Checklist

Owned by Daniel Tessema (`RU 0594/17`) on branch feature/qa-docs.

## Pre-Merge Verification
1. Pull latest main: git pull origin main
2. Run the full test suite: node --test
3. Confirm all tests pass with 0 failures.
4. Check that new modules include unit tests and markdown documentation.