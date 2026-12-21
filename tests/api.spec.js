const { test, expect } = require('@playwright/test');

test('API - GET Single Post - Status 200', async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');
  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body.id).toBe(1);
  expect(body.userId).toBe(1);
  expect(body.title).toBeTruthy();
});

test('API - GET All Posts - List Check', async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/posts');
  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body.length).toBeGreaterThan(0);
  expect(body[0]).toHaveProperty('title');
});

test('API - POST Create New Post', async ({ request }) => {
  const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
    data: {
      title: 'Mathesh Test',
      body: 'My first API test',
      userId: 1,
    }
  });
  expect(response.status()).toBe(201);

  const body = await response.json();
  expect(body.title).toBe('Mathesh Test');
});
