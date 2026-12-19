const express = require('express');
const mongoose = require('mongoose');
const WeeklyPlan = require('../models/WeeklyPlan');
const memoryStore = require('../data/memoryStore');
const { protect } = require('../middleware/auth');

const router = express.Router();

function isDbReady() {
  return mongoose.connection.readyState === 1;
}

// GET /api/plans — list user's saved weekly plans
router.get('/', protect, async (req, res) => {
  try {
    if (isDbReady()) {
      const plans = await WeeklyPlan.find({ user: req.user._id }).sort({ createdAt: -1 }).lean();
      return res.json({ plans });
    }
    const plans = memoryStore.plans.filter((p) => String(p.user) === String(req.user._id));
    return res.json({ plans });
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

    if (isDbReady()) {
      const plan = await WeeklyPlan.create({
        user: req.user._id,
        title: title || `Dalgorithm ${macroPriority || 'Balanced'} Week`,
        macroPriority: macroPriority || 'balanced',
        dietType: dietType || 'All',
        days,
      });
      return res.status(201).json({ plan });
    }

    const plan = {
      _id: `plan_${Date.now()}`,
      user: req.user._id,
      title: title || `Dalgorithm ${macroPriority || 'Balanced'} Week`,
      macroPriority: macroPriority || 'balanced',
      dietType: dietType || 'All',
      days,
      createdAt: new Date().toISOString(),
    };
    memoryStore.plans.unshift(plan);
    return res.status(201).json({ plan });
  } catch (err) {
    res.status(400).json({ message: 'Failed to save weekly plan.', error: err.message });
  }
});

// DELETE /api/plans/:id
router.delete('/:id', protect, async (req, res) => {
  try {
    if (isDbReady()) {
      const deleted = await WeeklyPlan.findOneAndDelete({ _id: req.params.id, user: req.user._id });
      if (!deleted) return res.status(404).json({ message: 'Plan not found.' });
      return res.json({ message: 'Plan deleted.' });
    }
    const before = memoryStore.plans.length;
    memoryStore.plans = memoryStore.plans.filter(
      (p) => !(String(p._id) === String(req.params.id) && String(p.user) === String(req.user._id))
    );
    if (memoryStore.plans.length === before) return res.status(404).json({ message: 'Plan not found.' });
    return res.json({ message: 'Plan deleted.' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete plan.', error: err.message });
  }
});

module.exports = router;
