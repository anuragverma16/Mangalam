const assert = require('node:assert/strict');
const { once } = require('node:events');
const test = require('node:test');
const jwt = require('jsonwebtoken');

process.env.ADMIN_EMAIL = 'admin@example.com';
process.env.ADMIN_PASSWORD = 'test-password';
process.env.JWT_SECRET = 'test-secret-with-more-than-thirty-two-characters';
process.env.CLIENT_URL = 'http://localhost:5173';
const app = require('../src/app');

let server;
let baseUrl;

test.before(async () => {
  server = app.listen(0);
  await once(server, 'listening');
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

test.after(async () => {
  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }
});

test('CORS allows the deployed Vercel app and rejects unknown origins', async () => {
  const allowedOrigin = 'https://mangalam-xi.vercel.app';
  const allowedResponse = await fetch(`${baseUrl}/api/admin/login`, {
    method: 'OPTIONS',
    headers: {
      Origin: allowedOrigin,
      'Access-Control-Request-Method': 'POST',
      'Access-Control-Request-Headers': 'content-type',
    },
  });
  assert.equal(allowedResponse.status, 204);
  assert.equal(allowedResponse.headers.get('access-control-allow-origin'), allowedOrigin);

  const blockedResponse = await fetch(`${baseUrl}/api/admin/login`, {
    method: 'OPTIONS',
    headers: {
      Origin: 'https://untrusted.example',
      'Access-Control-Request-Method': 'POST',
    },
  });
  assert.equal(blockedResponse.headers.get('access-control-allow-origin'), null);
});

test('admin login issues a token only for the configured credentials', async () => {
  const invalidResponse = await fetch(`${baseUrl}/api/admin/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'admin@example.com', password: 'wrong-password' }),
  });
  assert.equal(invalidResponse.status, 401);

  const validResponse = await fetch(`${baseUrl}/api/admin/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'admin@example.com', password: 'test-password' }),
  });
  const result = await validResponse.json();
  assert.equal(validResponse.status, 200);
  assert.equal(typeof result.token, 'string');
  assert.equal(result.password, undefined);
});

test('product management routes reject requests without an admin token', async () => {
  const response = await fetch(`${baseUrl}/api/admin/products`);
  const result = await response.json();

  assert.equal(response.status, 401);
  assert.equal(result.message, 'Admin sign-in is required.');

  const updateResponse = await fetch(`${baseUrl}/api/admin/products/not-an-object-id`, {
    method: 'PUT',
  });
  assert.equal(updateResponse.status, 401);

  const deleteResponse = await fetch(`${baseUrl}/api/admin/products/not-an-object-id`, {
    method: 'DELETE',
  });
  assert.equal(deleteResponse.status, 401);
});

test('product edit and delete routes reject invalid product IDs', async () => {
  const token = jwt.sign(
    { role: 'admin' },
    process.env.JWT_SECRET,
    { subject: process.env.ADMIN_EMAIL, expiresIn: '8h' }
  );
  for (const method of ['PUT', 'DELETE']) {
    const response = await fetch(`${baseUrl}/api/admin/products/not-an-object-id`, {
      method,
      headers: { Authorization: `Bearer ${token}` },
      ...(method === 'PUT' ? { body: new FormData() } : {}),
    });
    const result = await response.json();

    assert.equal(response.status, 400);
    assert.equal(result.message, 'The product ID is invalid.');
  }
});

test('admin product creation allows only women and new arrivals categories', async () => {
  const token = jwt.sign(
    { role: 'admin' },
    process.env.JWT_SECRET,
    { subject: process.env.ADMIN_EMAIL, expiresIn: '8h' }
  );
  for (const category of ['men', 'kids']) {
    const form = new FormData();
    form.set('name', 'Unsupported item');
    form.set('category', category);
    form.set('sellingPrice', '100');
    form.set('originalPrice', '100');
    form.set('stock', '1');
    form.set('description', 'An unsupported category item.');

    const response = await fetch(`${baseUrl}/api/admin/products`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: form,
    });
    const result = await response.json();

    assert.equal(response.status, 400);
    assert.match(result.message, /category/i);
  }

  const newArrivalsForm = new FormData();
  newArrivalsForm.set('name', 'Latest arrivals test item');
  newArrivalsForm.set('category', 'new-arrivals');
  newArrivalsForm.set('sellingPrice', '100');
  newArrivalsForm.set('originalPrice', '100');
  newArrivalsForm.set('stock', '1');
  newArrivalsForm.set('description', 'A valid new arrivals item.');

  const newArrivalsResponse = await fetch(`${baseUrl}/api/admin/products`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: newArrivalsForm,
  });
  const newArrivalsResult = await newArrivalsResponse.json();
  assert.equal(newArrivalsResponse.status, 400);
  assert.match(newArrivalsResult.message, /image/i);
});
