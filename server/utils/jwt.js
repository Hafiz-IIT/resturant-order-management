const jwt = require('jsonwebtoken');

function getSecret() {
  const secret = process.env.JWT_SECRET;
  if (typeof secret !== 'string' || secret.length < 32) {
    throw new Error('JWT_SECRET must contain at least 32 characters');
  }
  return secret;
}

function createAccessToken(admin) {
  return jwt.sign(
    { username: admin.username },
    getSecret(),
    { subject: admin.id, expiresIn: '1h', issuer: 'restaurant-order-management' }
  );
}

function verifyAccessToken(token) {
  return jwt.verify(token, getSecret(), {
    issuer: 'restaurant-order-management',
    algorithms: ['HS256']
  });
}

module.exports = { createAccessToken, verifyAccessToken };
