# Skin Accessibility Specification

This document defines accessibility decisions for the Skin project before building Project A and Project B.

## 1) Heading structure

We use one clear page title and a logical heading order so screen reader users can understand the page quickly.

- Exactly one `h1`: **Skin**.
- No skipped levels (for example: do not jump from `h2` to `h4`).
- Section headings use `h2` for the three main areas:
  - Search and Results
  - Product Details
  - Sign-up Form
- Sub-content inside a section can use `h3` if needed.

Why this helps:
- Screen reader users often navigate by headings.
- A consistent structure makes content easier to scan and less confusing.

## 2) Semantic landmarks

We use landmarks so assistive technology can jump directly to important regions.

- `header` = site identity and skip link.
- `nav` = links to Search/Results, Product Details, and Sign-up.
- `main` = all primary assignment tasks.
- `footer` = low-priority information and utility links.

Why this helps:
- Landmark navigation gives fast orientation.
- It reduces keyboard effort for users who do not use a mouse.

## 3) Keyboard focus order for the main task

This is the exact expected keyboard path for the full user journey.

### A. Search for a skincare product

1. Skip link (first focusable item)
2. Main navigation links (in visual order)
3. Search input (labelled "Search")
4. Product cards in results order (left to right, top to bottom)

### B. Open details, close dialog, and return

5. Product "View details" trigger (button or product link)
6. Dialog opens and focus moves inside dialog (dialog heading or Close button)
7. User tabs through dialog controls only (focus trap)
8. User closes dialog with `Escape` or Close button
9. Focus returns to the same product trigger that opened the dialog

### C. Save product and complete sign-up form

10. Next focus target is the product save control (icon-only button)
11. Save button accessible name format: `Save {Product Name}`
12. Focus continues to form fields in this order:
    - Name
    - Email
    - Choice control (radio group or select)
    - Consent checkbox
    - Submit button

Why this helps:
- Predictable focus order prevents users from getting lost.
- Returning focus after dialog close avoids "focus disappearing" problems.

## 4) Dialog focus behavior

Dialog rules:

- The dialog uses proper semantics (`role="dialog"` or native `<dialog>`) and has an accessible name.
- On open, focus moves into the dialog immediately.
- Focus is trapped inside while open.
- `Escape` closes the dialog.
- A visible Close button also closes the dialog.
- On close, focus always returns to the original opener.

Why this helps:
- Keyboard and screen reader users can safely enter and exit the dialog without losing context.

## 5) Image alt text rules

### Product images (informative)

Use meaningful alt text that identifies the product, for example:
- `alt="Hydrating Serum bottle"`
- `alt="Barrier Repair Cream jar"`

Rules:
- Mention product name first.
- Keep text short and useful.
- Do not write "image of" unless needed for clarity.

### Decorative images

Use empty alt text:
- `alt=""`

Examples of decorative images:
- background/hero decoration
- visual flourishes that add mood but no new information

Why this helps:
- Informative images are announced.
- Decorative images are skipped, reducing noise.

## 6) Colour system and measured contrast ratios

Source of exact colours: Figma file `NMW41IDa9X5FAsLPRxMyoq`, node `1:5` (Desktop - 1), read from design-context output.

Detected color tokens from the design:
- `#E19E97` (rose sections / announcement background)
- `#F4E8F6` (light lavender surfaces)
- `#533E3C` (footer dark background)
- `#654B48` (promo bar text)
- `#000000` (primary dark text/icons)
- `#FFFFFF` (footer text)

### Calculated contrast pairs

WCAG targets used in this project:
- Normal text: at least `4.5:1`
- Relevant icons and interface boundaries: at least `3:1`

| Foreground | Background | Ratio | Meets 4.5:1 text? | Meets 3:1 UI/icon? | Notes |
|---|---|---:|---|---|---|
| `#000000` | `#F4E8F6` | `17.72:1` | Yes | Yes | Strong contrast |
| `#000000` | `#E19E97` | `9.54:1` | Yes | Yes | Good for headings/body |
| `#654B48` | `#E19E97` | `3.60:1` | No | Yes | OK for larger/non-body UI text only |
| `#FFFFFF` | `#533E3C` | `9.90:1` | Yes | Yes | Good footer text combo |
| `#F4E8F6` | `#533E3C` | `8.35:1` | Yes | Yes | Good icon/line color on dark |
| `#F4E8F6` | `#E19E97` | `1.86:1` | No | No | Do not use for essential text/icons |

Implementation decision from these results:
- Use dark text (`#000000` or equivalent) on rose/lavender backgrounds for normal content.
- Keep white/light text for dark footer only.
- Avoid the low-contrast `#F4E8F6` on `#E19E97` for important text, icons, or controls.

## 7) Form errors and success messaging

### Error behavior

- Errors appear only after submit is attempted.
- Error text is placed next to the related field.
- Invalid fields get `aria-invalid="true"`.
- Each invalid field is linked to its error text with `aria-describedby`.
- An error summary region appears near the top of the form and is announced (for example, polite live region).

### Success behavior

- On valid submission, show a clear success message near the form.
- Success message should be announced (polite live region).
- Keep focus stable (do not unexpectedly move focus away unless there is a clear reason).

Why this helps:
- Users can identify exactly what to fix.
- Screen readers receive the same feedback as visual users.

## 8) Focus indicators and touch targets

- Every interactive element must show a visible focus indicator.
- Focus indicator must be high contrast and visible on both light and rose backgrounds.
- Minimum target size for touch and pointer inputs: `24 x 24` CSS pixels.
- Icon-only controls (for example Save) must still meet target size and have an accessible name.

Why this helps:
- Users can see where keyboard focus is.
- Larger targets reduce accidental taps/clicks.

---

Status note:
- This specification is complete for review.
- Project A and Project B are **not built yet** by design.
