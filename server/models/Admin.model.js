const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');

const adminSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true, trim: true },
  password: { type: String, required: true, select: false },
  email: { type: String, unique: true, sparse: true, lowercase: true, trim: true },
  createdAt: { type: Date, default: Date.now }
});

adminSchema.pre('save', async function hashPassword() {
  if (this.isModified('password')) {
    this.password = await bcrypt.hash(this.password, 12);
  }
});

adminSchema.methods.verifyPassword = async function verifyPassword(candidate) {
  const storedPassword = this.password;
  const isBcryptHash = typeof storedPassword === 'string' &&
    storedPassword.length === 60 &&
    storedPassword.startsWith('$2');

  if (isBcryptHash) return bcrypt.compare(candidate, storedPassword);

  // Upgrade a legacy plaintext record only after a successful timing-safe comparison.
  const stored = Buffer.from(String(storedPassword));
  const supplied = Buffer.from(candidate);
  const matches = stored.length === supplied.length && crypto.timingSafeEqual(stored, supplied);
  if (matches) {
    this.password = candidate;
    await this.save();
  }
  return matches;
};

module.exports = mongoose.model('Admin', adminSchema);
