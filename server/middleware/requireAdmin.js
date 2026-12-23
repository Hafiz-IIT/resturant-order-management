const { verifyAccessToken } = require('../utils/jwt');

module.exports = function requireAdmin(req, res, next) {
  const header = req.get('authorization') || '';
  const match = /^Bearer\s+(.+)$/i.exec(header);
  if (!match) return res.status(401).json({ error: 'Bearer token required' });

  try {
    const claims = verifyAccessToken(match[1]);
    req.admin = { id: claims.sub, username: claims.username };
    return next();
  } catch (_error) {
    return res.status(401).json({ error: 'Invalid or expired access token' });
  }
};
