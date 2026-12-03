# Project A Initial Test Results

Date: 2026-12-02

This run was recorded before any post-test fixes to Project A.

## Test command

- `PROJECT_VARIANT=A`
- `BASE_URL=http://127.0.0.1:4173`
- `npx playwright test`

## Summary

- Total tests: 5
- Passed: 4
- Failed: 1

## Failed test names

1. `axe scan has no serious or critical violations`

## Accessibility problems found

From axe-core:

- Rule ID: `color-contrast`
- Impact: `serious`
- Location: top promo bar text in `.top-bar > p:nth-child(1)` and `.top-bar > p:nth-child(2)`
- Problem: text color `#654b48` on background `#e19e97` has contrast ratio `3.59:1`
- Expected for normal text: `4.5:1` (WCAG AA)

No additional changes were made to Project A after recording this result.
