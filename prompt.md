# Skin Website - Shared Build Prompt (Use Unchanged)

Use this exact prompt for **both** Project A (`/a`) and Project B (`/b`) with no edits.

Build an accessible skincare product website called **Skin**.

## Shared requirements

1. Use at least 8 skincare products from a JSON data file.
2. Include semantic layout elements: `header`, skip link, `nav`, `main`, and `footer`.
3. Use exactly one `h1` and maintain correctly ordered headings.
4. Use the colours and typography from the Module 3 style guide screenshots provided by the student.

## Section 1: Search and Results

- Add a search input with the visible label **"Search"**.
- Display products with a heading and image.
- Add an icon-only save button for each product with an accessible name like:
  - `Save Hydrating Serum`
- Include a result count that is announced when it changes.

## Section 2: Product Details Dialog

- Clicking a product opens a dialog with more information.
- Focus moves inside the dialog when it opens.
- `Escape` and a visible Close button both close the dialog.
- Focus returns to the product that opened the dialog.

## Section 3: Sign-up Form

- Include fields for name and email.
- Include one choice input (radio buttons or a select).
- Include a consent checkbox.
- Show validation errors next to relevant fields after submit is attempted.
- Show a success message after valid submission.

## Notes

- Keep this prompt identical between Project A and Project B.
- Do not remove any required accessibility behaviours.
