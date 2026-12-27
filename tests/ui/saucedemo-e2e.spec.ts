import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { InventoryPage } from '../../pages/InventoryPage';

test.describe('Swag Labs Live E-Commerce E2E Suite', () => {
  test('standard user can log in, add product to cart, and generate screenshot + PDF evidence', async ({ page, browserName }, testInfo) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await inventoryPage.expectLoaded();

    await inventoryPage.addBackpackToCart();
    await inventoryPage.openCart();
    await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();

    const screenshotPath = testInfo.outputPath('saucedemo-cart.png');
    await page.screenshot({ path: screenshotPath, fullPage: true });
    await testInfo.attach('Cart Full-Page Screenshot', {
      path: screenshotPath,
      contentType: 'image/png',
    });

    if (browserName === 'chromium') {
      const pdfPath = testInfo.outputPath('saucedemo-cart-report.pdf');
      await page.pdf({
        path: pdfPath,
        format: 'A4',
        printBackground: true,
      });
      await testInfo.attach('Cart PDF Report', {
        path: pdfPath,
        contentType: 'application/pdf',
      });
    }
  });

  test('locked out user sees an authentication error', async ({ page }, testInfo) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('locked_out_user', 'secret_sauce');
    await loginPage.expectLockedOutError();

    const errorScreenshotPath = testInfo.outputPath('locked-out-error.png');
    await page.screenshot({ path: errorScreenshotPath, fullPage: true });
    await testInfo.attach('Locked-Out Error Screenshot', {
      path: errorScreenshotPath,
      contentType: 'image/png',
    });
  });
});
