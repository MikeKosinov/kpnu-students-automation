import { test, expect, Page } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

async function openHomePageAndAcceptConsent(page: Page) {
  await page.goto(`${process.env.BASE_URL}`, { waitUntil: 'domcontentloaded' });
  const consentButton = page.getByRole('button', { name: 'Consent' });
  try {
    await consentButton.waitFor({ state: 'visible', timeout: 3000 });
    await consentButton.click();
  } catch {
    // Consent dialog is not shown in non-EEA regions
  }
}

test.describe('Test setup before testing', () => {
  test('Verify title of service', async ({ page }) => {
    await openHomePageAndAcceptConsent(page);
    await expect(page).toHaveTitle(/Automation Exercise/);
    await expect(page.getByRole('heading', { name: 'AutomationExercise' }).first()).toBeVisible();
  });

  test('Verify "Sign in" link works properly', async ({ page }) => {
    await openHomePageAndAcceptConsent(page);
    await page.getByRole('link', { name: /Signup \/ Login/ }).click();
    await expect(page.getByRole('heading', { name: 'Login to your account' })).toBeVisible();
  });

  test('Verify "Create an account" works properly', async ({ page }) => {
    await openHomePageAndAcceptConsent(page);
    await page
      .getByRole('banner')
      .getByRole('link', { name: /Signup \/ Login/ })
      .click();
    await expect(page.getByRole('heading', { name: 'New User Signup!' })).toBeVisible();
  });
});
