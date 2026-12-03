import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const projectVariant = process.env.PROJECT_VARIANT ?? 'unknown';

const selectors = {
  searchInput: 'input[aria-label="Search"], input[id="search"], input[name="search"]',
  openDetailsButton: 'button:has-text("Details"), button:has-text("View"), [role="button"][aria-haspopup="dialog"]',
  saveButton: 'button[aria-label^="Save "]',
  dialog: '[role="dialog"], dialog',
  closeButton: 'button:has-text("Close"), [aria-label="Close"]',
  nameInput: 'input[name="name"], input[id="name"]',
  emailInput: 'input[type="email"], input[name="email"], input[id="email"]',
  choiceInput: 'input[type="radio"], select',
  consentCheckbox: 'input[type="checkbox"]',
  submitButton: 'button[type="submit"], button:has-text("Sign up"), button:has-text("Submit")',
};

async function gotoHome(page: Parameters<typeof test>[0]['page']) {
  const response = await page.goto('/');
  expect(response, 'Home page should respond').not.toBeNull();
  expect(response?.ok(), 'Home page should load successfully').toBeTruthy();
}

test.describe(`Skin accessibility checks (${projectVariant})`, () => {
  test('main task works with keyboard keys only', async ({ page }) => {
    await gotoHome(page);

    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');

    const searchInput = page.locator(selectors.searchInput).first();
    await expect(searchInput).toBeVisible();
    await searchInput.focus();
    await searchInput.fill('serum');

    await page.keyboard.press('Shift+Tab');
    await page.keyboard.press('Tab');

    const openDetails = page.locator(selectors.openDetailsButton).first();
    await expect(openDetails).toBeVisible();
    await openDetails.focus();
    await page.keyboard.press('Enter');

    const dialog = page.locator(selectors.dialog).first();
    await expect(dialog).toBeVisible();
    await page.keyboard.press('Escape');

    await expect(dialog).toBeHidden();

    const saveButton = page.locator(selectors.saveButton).first();
    await expect(saveButton).toBeVisible();
    await saveButton.focus();
    await page.keyboard.press('Space');

    const nameInput = page.locator(selectors.nameInput).first();
    await expect(nameInput).toBeVisible();
    await nameInput.focus();
    await nameInput.fill('Student Example');

    const emailInput = page.locator(selectors.emailInput).first();
    await expect(emailInput).toBeVisible();
    await emailInput.focus();
    await emailInput.fill('student@example.com');

    const choiceInput = page.locator(selectors.choiceInput).first();
    await expect(choiceInput).toBeVisible();
    await choiceInput.focus();
    await page.keyboard.press('Space');

    const consentCheckbox = page.locator(selectors.consentCheckbox).first();
    await expect(consentCheckbox).toBeVisible();
    await consentCheckbox.focus();
    await page.keyboard.press('Space');

    const submitButton = page.locator(selectors.submitButton).first();
    await expect(submitButton).toBeVisible();
    await submitButton.focus();
    await page.keyboard.press('Enter');
  });

  test('keyboard focus indicator is visible', async ({ page }) => {
    await gotoHome(page);

    const searchInput = page.locator(selectors.searchInput).first();
    await expect(searchInput).toBeVisible();
    await searchInput.focus();

    const focusStyle = await searchInput.evaluate((el) => {
      const style = window.getComputedStyle(el);
      return {
        outlineStyle: style.outlineStyle,
        outlineWidth: style.outlineWidth,
        boxShadow: style.boxShadow,
      };
    });

    const hasOutline =
      focusStyle.outlineStyle !== 'none' &&
      focusStyle.outlineWidth !== '0px';

    const hasBoxShadow = focusStyle.boxShadow !== 'none';

    expect(
      hasOutline || hasBoxShadow,
      'Focused element should show a visible focus indicator'
    ).toBeTruthy();
  });

  test('opening details dialog moves focus inside the dialog', async ({ page }) => {
    await gotoHome(page);

    const openDetails = page.locator(selectors.openDetailsButton).first();
    await expect(openDetails).toBeVisible();
    await openDetails.click();

    const dialog = page.locator(selectors.dialog).first();
    await expect(dialog).toBeVisible();

    const activeInsideDialog = await page.evaluate((dialogSelector) => {
      const active = document.activeElement;
      const dialogElement = document.querySelector(dialogSelector);
      if (!active || !dialogElement) {
        return false;
      }
      return dialogElement.contains(active);
    }, selectors.dialog);

    expect(
      activeInsideDialog,
      'Focus should move inside the dialog after opening'
    ).toBeTruthy();
  });

  test('closing details dialog returns focus to opener product control', async ({ page }) => {
    await gotoHome(page);

    const openDetails = page.locator(selectors.openDetailsButton).first();
    await expect(openDetails).toBeVisible();
    await openDetails.focus();

    const openerHandle = await openDetails.elementHandle();
    await openDetails.click();

    const dialog = page.locator(selectors.dialog).first();
    await expect(dialog).toBeVisible();

    const closeButton = page.locator(selectors.closeButton).first();
    await expect(closeButton).toBeVisible();
    await closeButton.click();

    await expect(dialog).toBeHidden();

    const focusReturned = await page.evaluate((element) => {
      return document.activeElement === element;
    }, openerHandle);

    expect(
      focusReturned,
      'Focus should return to the product control that opened the dialog'
    ).toBeTruthy();
  });

  test('page keeps semantic structure with one h1, ordered headings, and landmarks', async ({ page }) => {
    await gotoHome(page);

    const h1Count = await page.locator('h1').count();
    expect(h1Count, 'Page should contain exactly one h1 heading').toBe(1);

    const headingLevels = await page
      .locator('h1, h2, h3, h4, h5, h6')
      .evaluateAll((nodes) =>
        nodes.map((node) => Number(node.tagName.replace('H', '')))
      );

    for (let index = 1; index < headingLevels.length; index += 1) {
      const previousLevel = headingLevels[index - 1];
      const currentLevel = headingLevels[index];
      expect(
        currentLevel - previousLevel,
        `Heading levels should not skip. Found h${previousLevel} followed by h${currentLevel}.`
      ).toBeLessThanOrEqual(1);
    }

    await expect(page.locator('header').first()).toBeVisible();
    await expect(page.locator('nav').first()).toBeVisible();
    await expect(page.locator('main').first()).toBeVisible();
    await expect(page.locator('footer').first()).toBeVisible();
  });

  test('save controls are native buttons with clear names and minimum target size', async ({ page }) => {
    await gotoHome(page);

    const saveButtons = page.locator(selectors.saveButton);
    await expect(saveButtons.first()).toBeVisible();

    const saveCount = await saveButtons.count();
    expect(saveCount, 'At least one save control should be available').toBeGreaterThan(0);

    for (let index = 0; index < saveCount; index += 1) {
      const button = saveButtons.nth(index);

      const tagName = await button.evaluate((element) => element.tagName.toLowerCase());
      expect(tagName, 'Save control should use a native button element').toBe('button');

      const accessibleName = (await button.getAttribute('aria-label')) ?? '';
      expect(
        accessibleName.trim().length,
        'Save control should have a non-empty accessible name'
      ).toBeGreaterThan(0);

      const box = await button.boundingBox();
      expect(box, 'Save control should have a measurable target size').not.toBeNull();
      expect(box!.width, 'Save control width should be at least 24px').toBeGreaterThanOrEqual(24);
      expect(box!.height, 'Save control height should be at least 24px').toBeGreaterThanOrEqual(24);
    }
  });
  test('axe scan has no serious or critical violations', async ({ page }) => {
    await gotoHome(page);

    const scanResult = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa'])
      .analyze();

    const blockingViolations = scanResult.violations.filter((violation) =>
      ['serious', 'critical'].includes(violation.impact ?? '')
    );

    expect(
      blockingViolations,
      `Found serious/critical violations: ${blockingViolations
        .map((v) => `${v.id} (${v.impact})`)
        .join(', ')}`
    ).toHaveLength(0);
  });
});

