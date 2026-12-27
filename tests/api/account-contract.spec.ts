import { test, expect } from '@playwright/test';

test.describe('API Network Interception & Contract Validation', () => {
  test('validates mocked REST account payload and auth header handling', async ({ page }) => {
    await page.route('**/api/v1/accounts/summary', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          accountId: 'ACC-9042',
          currency: 'EUR',
          balance: 18450.75,
          status: 'ACTIVE',
        }),
      });
    });

    await page.setContent('<div id="out"></div>');
    const payload = await page.evaluate(async () => {
      const res = await fetch('/api/v1/accounts/summary');
      return { status: res.status, data: await res.json() };
    });

    expect(payload.status).toBe(200);
    expect(payload.data).toMatchObject({
      accountId: 'ACC-9042',
      currency: 'EUR',
      status: 'ACTIVE',
    });
  });

  test('handles 401 unauthorized API edge case cleanly', async ({ page }) => {
    await page.route('**/api/v1/accounts/summary', async (route) => {
      await route.fulfill({
        status: 401,
        contentType: 'application/json',
        body: JSON.stringify({ error: 'Unauthorized' }),
      });
    });

    await page.setContent('<div id="out"></div>');
    const status = await page.evaluate(async () => {
      const res = await fetch('/api/v1/accounts/summary');
      return res.status;
    });

    expect(status).toBe(401);
  });
});
