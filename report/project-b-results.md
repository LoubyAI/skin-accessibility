# Project B Test Results and Comparison

Date: 2026-12-02

## Project B initial results (before fixes)

### Test command

- `PROJECT_VARIANT=B`
- `BASE_URL=http://127.0.0.1:4273`
- `npm --prefix tests run test:b -- --reporter=list`

### Summary

- Total tests: 5
- Passed: 4
- Failed: 1

### Failed test name

1. `axe scan has no serious or critical violations`

### Initial accessibility problem found

- Rule ID: `color-contrast`
- Impact: `serious`
- Location: `.top-bar > p:nth-child(1)` and `.top-bar > p:nth-child(2)`
- Initial contrast: `3.59:1`
- Expected: at least `4.5:1` for normal text (WCAG AA)

## Project B fixes made

- Updated promo text color in `b/styles.css` from `#654b48` to `#503936`.
- Kept layout, features, and skincare content the same as Project A.

## Project B final results (after fixes)

### Summary

- Total tests: 5
- Passed: 5
- Failed: 0

### Required tests status

- Keyboard main task test: passed
- Visible focus indicator test: passed
- Dialog focus on open test: passed
- Focus return on dialog close test: passed
- Axe serious/critical violations test: passed

## Comparison with Project A

- Project A (initial): 4 passed, 1 failed (`color-contrast` in promo bar)
- Project B (initial): 4 passed, 1 failed (`color-contrast` in promo bar)
- Project B (final): 5 passed, 0 failed

Project B now passes every required shared accessibility test while Project A remains unchanged for comparison.
