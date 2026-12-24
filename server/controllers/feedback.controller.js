const Feedback = require('../models/feedback.model');
const { validateFeedbackPayload } = require('../utils/requestValidation');

exports.getAllFeedback = async (req, res, next) => {
  try {
    const feedback = await Feedback.find();
    return res.json(feedback);
  } catch (error) {
    return next(error);
  }
};

exports.createFeedback = async (req, res, next) => {
  try {
    const validation = validateFeedbackPayload(req.body);
    if (validation.error) return res.status(400).json({ error: validation.error });
    const feedback = new Feedback(validation.value);
    await feedback.save();
    return res.status(201).json(feedback);
  } catch (error) {
    return next(error);
  }
};
