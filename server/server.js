const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const orderRoutes = require('./routes/order.routes');
const menuItemRoutes = require('./routes/menuitem.routes');
const feedbackRoutes = require('./routes/feedback.routes');
const adminRoutes = require('./routes/admin.routes');

const app = express();
app.use(cors());
app.use(express.json({ limit: '100kb' }));

app.use('/api/orders', orderRoutes);
app.use('/api/menu', menuItemRoutes);
app.use('/api/feedback', feedbackRoutes);
app.use('/api/admins', adminRoutes);

app.use((error, req, res, next) => {
  if (error && error.code === 11000) {
    return res.status(409).json({ error: 'A record with this unique value already exists' });
  }
  console.error(error);
  return res.status(500).json({ error: 'Internal server error' });
});

async function start() {
  const required = ['MONGO_URI', 'JWT_SECRET', 'ADMIN_BOOTSTRAP_TOKEN'];
  const missing = required.filter((key) => !process.env[key]);
  if (missing.length) throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
  if (process.env.JWT_SECRET.length < 32) throw new Error('JWT_SECRET must contain at least 32 characters');

  await mongoose.connect(process.env.MONGO_URI);
  const port = Number(process.env.PORT || 5000);
  app.listen(port, () => console.log(`Server running on port ${port}`));
}

if (require.main === module) {
  start().catch((error) => {
    console.error('Server startup failed:', error.message);
    process.exit(1);
  });
}

module.exports = { app, start };
