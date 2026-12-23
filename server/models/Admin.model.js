const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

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
  if (/^\\$2[aby]\\$/.test(this.password)) {
    return bcrypt.compare(candidate, this.password);
  }
  // One-time compatibility path for legacy plaintext records: upgrade on successful login.
  const stored = Buffer.from(this.password);
  const supplied = Buffer.from(candidate);
  const matches = stored.length === supplied.length && require('crypto').timingSafeEqual(stored, supplied);
  if (matches) {
    this.password = candidate;
    await this.save();
  }
  return matches;
};

module.exports = mongoose.model('Admin', adminSchema);
