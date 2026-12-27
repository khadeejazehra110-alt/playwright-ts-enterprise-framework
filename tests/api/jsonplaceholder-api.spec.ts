import { test, expect } from '@playwright/test';

const API_BASE = 'https://jsonplaceholder.typicode.com';

test.describe('JSONPlaceholder Live REST API Contract Suite', () => {
  test('GET /users/1 returns 200 with valid user schema', async ({ request }) => {
    const response = await request.get(`${API_BASE}/users/1`);
    expect(response.status()).toBe(200);

    const user = await response.json();
    expect(user).toMatchObject({
      id: 1,
      name: expect.any(String),
      username: expect.any(String),
      email: expect.any(String),
    });
  });

  test('POST /posts creates a new post and returns 201', async ({ request }) => {
    const payload = {
      title: 'Playwright API Automation',
      body: 'Automated contract check via Playwright request fixture',
      userId: 1,
    };

    const response = await request.post(`${API_BASE}/posts`, { data: payload });
    expect(response.status()).toBe(201);

    const created = await response.json();
    expect(created.title).toBe(payload.title);
    expect(created.userId).toBe(1);
    expect(created.id).toBeDefined();
  });

  test('GET /posts/99999 returns 404 for non-existent resource', async ({ request }) => {
    const response = await request.get(`${API_BASE}/posts/99999`);
    expect(response.status()).toBe(404);
  });
});
