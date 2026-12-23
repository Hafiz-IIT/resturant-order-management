const test = require('node:test');
const assert = require('node:assert/strict');

process.env.JWT_SECRET = 'test-secret-that-is-long-enough-for-hmac-sha256';
const { createAccessToken, verifyAccessToken } = require('../utils/jwt');

test('access token contains the admin subject and expires', () => {
  const token = createAccessToken({ id: 'admin-123', username: 'owner' });
  const claims = verifyAccessToken(token);
  assert.equal(claims.sub, 'admin-123');
  assert.equal(claims.username, 'owner');
  assert.equal(claims.iss, 'restaurant-order-management');
  assert.ok(claims.exp > claims.iat);
});

test('invalid tokens are rejected', () => {
  assert.throws(() => verifyAccessToken('not-a-jwt'));
});

test('short JWT secret is rejected', () => {
  const previous = process.env.JWT_SECRET;
  process.env.JWT_SECRET = 'short';
  try {
    assert.throws(() => createAccessToken({ id: 'x', username: 'x' }), /at least 32/);
  } finally {
    process.env.JWT_SECRET = previous;
  }
});
