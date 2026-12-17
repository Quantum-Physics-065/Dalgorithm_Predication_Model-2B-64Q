const express = require('express');
const WeeklyPlan = require('../models/WeeklyPlan');
const { protect } = require('../middleware/auth');

const router = express.Router();

// GET /api/plans — list user's saved weekly plans
router.get('/', protect, async (req, res) => {
  try {
    const plans = await WeeklyPlan.find({ user: req.user._id }).sort({ createdAt: -1 }).lean();
    res.json({ plans });
  } catch (err) {
    res.status(500).json({ message: 'Failed to load saved plans.', error: err.message });
  }
});

// POST /api/plans — save a weekly plan
router.post('/', protect, async (req, res) => {
  try {
    const { title, macroPriority, dietType, days } = req.body;
    if (!days || !Array.isArray(days) || days.length === 0) {
      return res.status(400).json({ message: 'Weekly plan days are required.' });
    }

    const plan = await WeeklyPlan.create({
      user: req.user._id,
      title: title || `Indian ${macroPriority || 'Balanced'} Week`,
      macroPriority: macroPriority || 'balanced',
      dietType: dietType || 'All',
      days,
    });
    res.status(201).json({ plan });
  } catch (err) {
    res.status(400).json({ message: 'Failed to save weekly plan.', error: err.message });
  }
});

// DELETE /api/plans/:id
router.delete('/:id', protect, async (req, res) => {
  try {
    const deleted = await WeeklyPlan.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!deleted) return res.status(404).json({ message: 'Plan not found.' });
    res.json({ message: 'Plan deleted.' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete plan.', error: err.message });
  }
});

module.exports = router;
