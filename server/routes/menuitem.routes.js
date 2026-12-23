const express = require('express');
const router = express.Router();
const menuItemController = require('../controllers/menuitem.controller');
const requireAdmin = require('../middleware/requireAdmin');

router.get('/', menuItemController.getAllMenuItems);
router.post('/', requireAdmin, menuItemController.createMenuItem);

module.exports = router;
