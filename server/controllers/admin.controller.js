const crypto = require('crypto');
const Admin = require('../models/Admin.model');
const { createAccessToken } = require('../utils/jwt');

function matchesSecret(candidate, expected) {
  if (typeof candidate !== 'string' || typeof expected !== 'string' || !expected) return false;
  const left = Buffer.from(candidate);
  const right = Buffer.from(expected);
  return left.length === right.length && crypto.timingSafeEqual(left, right);
}

exports.bootstrapAdmin = async (req, res, next) => {
  try {
    if (!matchesSecret(req.get('x-admin-bootstrap-token'), process.env.ADMIN_BOOTSTRAP_TOKEN)) {
      return res.status(401).json({ error: 'Invalid bootstrap token' });
    }
    if (await Admin.exists({})) {
      return res.status(409).json({ error: 'Bootstrap is closed because an admin already exists' });
    }
    const { username, password, email } = req.body || {};
    if (typeof username !== 'string' || !username.trim() ||
        typeof password !== 'string' || password.length < 12) {
      return res.status(400).json({ error: 'A username and password of at least 12 characters are required' });
    }
    const admin = await Admin.create({ username: username.trim(), password, email });
    return res.status(201).json({ id: admin.id, username: admin.username, email: admin.email });
  } catch (error) {
    return next(error);
  }
};

exports.login = async (req, res, next) => {
  try {
    const { username, password } = req.body || {};
    if (typeof username !== 'string' || typeof password !== 'string') {
      return res.status(400).json({ error: 'Username and password are required' });
    }
    const admin = await Admin.findOne({ username: username.trim() }).select('+password');
    if (!admin || !(await admin.verifyPassword(password))) {
      return res.status(401).json({ error: 'Invalid username or password' });
    }
    const token = createAccessToken({ id: admin.id, username: admin.username });
    return res.json({ token, token_type: 'Bearer', expires_in: '1h' });
  } catch (error) {
    return next(error);
  }
};

exports.getAllAdmins = async (req, res, next) => {
  try {
    const admins = await Admin.find().select('username email createdAt');
    return res.json(admins);
  } catch (error) {
    return next(error);
  }
};
