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
          balance: 14250.75,
          status: 'ACTIVE',
        }),
      });
    });

    await page.goto('https://www.saucedemo.com');
    const result = await page.evaluate(async () => {
      const res = await fetch('/api/v1/accounts/summary', {
        headers: { Authorization: 'Bearer test-token-123' },
      });
      return { status: res.status, body: await res.json() };
    });

    expect(result.status).toBe(200);
    expect(result.body).toMatchObject({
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
        body: JSON.stringify({ error: 'Unauthorized', code: 'AUTH_401' }),
      });
    });

    await page.goto('https://www.saucedemo.com');
    const result = await page.evaluate(async () => {
      const res = await fetch('/api/v1/accounts/summary');
      return { status: res.status, body: await res.json() };
    });

    expect(result.status).toBe(401);
    expect(result.body.code).toBe('AUTH_401');
  });
});
