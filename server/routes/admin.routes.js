const express = require('express');
const router = express.Router();
const adminController = require('../controllers/admin.controller');
const requireAdmin = require('../middleware/requireAdmin');

router.post('/bootstrap', adminController.bootstrapAdmin);
router.post('/login', adminController.login);
router.get('/', requireAdmin, adminController.getAllAdmins);

module.exports = router;
