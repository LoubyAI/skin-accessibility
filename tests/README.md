# Playwright Accessibility Tests

This folder contains reusable accessibility tests for both builds:
- Project A (without accessibility skill)
- Project B (with accessibility skill)

## Why these tests exist (simple explanation)

1. **Keyboard task flow test**
   - Checks that a person can finish the main task without a mouse.
   - Uses `Tab`, `Shift+Tab`, `Enter`, `Space`, and `Escape`.

2. **Visible focus test**
   - Checks that keyboard focus is clearly visible.
   - This helps users always know where they are on the page.

3. **Dialog focus-in test**
   - Checks that opening product details moves focus into the dialog.

4. **Dialog focus-return test**
   - Checks that closing the dialog returns focus to the product that opened it.

5. **axe-core scan test**
   - Runs an automated accessibility scan.
   - Fails on `serious` or `critical` violations.

## Reusability

The same tests run against either project by changing environment variables:

- `PROJECT_VARIANT` (for reporting only, e.g. `A` or `B`)
- `BASE_URL` (URL of the running site)

Examples:

- `PROJECT_VARIANT=A BASE_URL=http://127.0.0.1:4173 npx playwright test`
- `PROJECT_VARIANT=B BASE_URL=http://127.0.0.1:4273 npx playwright test`

## Important for assignment timeline

These tests are intentionally created **before** building either website.
So right now, failures are expected and useful as a baseline for your teacher.
