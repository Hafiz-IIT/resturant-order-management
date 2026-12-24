const MenuItem = require('../models/menuItem.model');
const { validateMenuItemPayload } = require('../utils/requestValidation');

exports.getAllMenuItems = async (req, res, next) => {
  try {
    const menu = await MenuItem.find();
    return res.json(menu);
  } catch (error) {
    return next(error);
  }
};

exports.createMenuItem = async (req, res, next) => {
  try {
    const validation = validateMenuItemPayload(req.body);
    if (validation.error) return res.status(400).json({ error: validation.error });
    const menuItem = new MenuItem(validation.value);
    await menuItem.save();
    return res.status(201).json(menuItem);
  } catch (error) {
    return next(error);
  }
};
