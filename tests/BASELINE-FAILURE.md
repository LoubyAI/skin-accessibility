# Pre-build Baseline (Expected Fail)

This baseline was captured **before** building Project A or Project B.

## Command run

- `npx playwright test`

## Result

- `5 failed`

## Why it fails right now

- The tests target `http://127.0.0.1:4173` by default.
- No Skin website is running yet (by assignment design at this stage).
- Error seen: `net::ERR_CONNECTION_REFUSED`.

This is the expected "failing first" checkpoint for the assignment.
