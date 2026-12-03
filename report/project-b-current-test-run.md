# Project B Current Test Run (After New Coverage Tests)

Date: 2026-12-02

## Command

- `PROJECT_VARIANT=B`
- `BASE_URL=http://127.0.0.1:4273`
- `npm --prefix tests run test:b -- --reporter=list`

## Result

- Total tests: 7
- Passed: 7
- Failed: 0

## Tests included

1. `main task works with keyboard keys only`
2. `keyboard focus indicator is visible`
3. `opening details dialog moves focus inside the dialog`
4. `closing details dialog returns focus to opener product control`
5. `page keeps semantic structure with one h1, ordered headings, and landmarks`
6. `save controls are native buttons with clear names and minimum target size`
7. `axe scan has no serious or critical violations`
