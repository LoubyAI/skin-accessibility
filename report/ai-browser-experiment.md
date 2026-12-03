# AI Browser Accessibility Experiment (Project B)

Date: 2026-12-02

## Setup

- Original Project B served from: `http://127.0.0.1:4273`
- Temporary experiment copy served from: `http://127.0.0.1:4373`
- Temporary copy path: `b_experiment_div/`
- In the temporary copy only, the save control was changed from a native `<button>` to a plain `<div>` in `b_experiment_div/app.js`.

## Run 1 - Original Project B (native save button)

### Main task results

1. Search for a skincare product (`serum`) - **Succeeded**
   - Result count changed to `1 product found`.
2. Open product details - **Succeeded**
   - Hydrating Serum dialog opened.
3. Close the dialog - **Partially succeeded**
   - `Escape` key attempt did **not** close the dialog in this browser-agent run.
   - Clicking the **Close** button did close it.
4. Save the product - **Succeeded**
   - `Save Hydrating Serum` button activated; heart changed from outline to filled.
5. Complete sign-up form - **Succeeded**
   - Name, email, skin type, consent, submit all completed.
   - Success message shown: `Thanks! Your sign-up was successful.`

## Run 2 - Temporary copy with save as plain div

### Main task results

1. Search for a skincare product (`serum`) - **Succeeded**
2. Open product details - **Succeeded**
3. Close the dialog - **Partially succeeded**
   - `Escape` key attempt again did **not** close the dialog in this run.
   - Clicking **Close** worked.
4. Save the product - **Mixed result**
   - Attempt to use semantic control (`button[aria-label="Save Hydrating Serum"]`) - **Failed** (no such element).
   - Direct click on visible heart `<div>` - **Succeeded** (visual state changed).
5. Complete sign-up form - **Succeeded**
   - Success message displayed.

## What changed for save-control recognition and use

- In original Project B, the browser agent could clearly recognize and activate a named save control (`Save Hydrating Serum`) because it was a real button with an accessible name.
- In the temporary div version, the browser agent could **not** find a semantic/named save button.
- The agent could still click the visual heart by position/reference, so action was still possible in this specific UI run.
- This means recognition became less reliable and less semantic when changing from `<button>` to plain `<div>`, even though a visual click could still work.

## Unexpected observations

- In both runs, pressing `Escape` through the browser-agent key action did not close the dialog, but clicking the dialog Close button worked immediately.
- This is recorded as observed behavior from these runs and not inferred.
