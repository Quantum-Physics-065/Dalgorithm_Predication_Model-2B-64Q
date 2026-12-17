const express = require('express');
const MenuItem = require('../models/MenuItem');
const { protect } = require('../middleware/auth');
const { deriveMacroLabel, trainModel, loadModel } = require('../ml/menuPredictor');

const router = express.Router();

// GET /api/menu — public browsing with filters
router.get('/', async (req, res) => {
  try {
    const { category, cuisine, season, mealType, dietType, macroClass, search, craving } = req.query;
    const filter = {};

    if (category && category !== 'All') filter.category = category;
    if (cuisine && cuisine !== 'All') filter.cuisine = cuisine;
    if (season && season !== 'All') {
      filter.seasons = { $in: [season, 'All-Season'] };
    }
    if (dietType && dietType !== 'All') {
      if (dietType === 'Veg') filter.dietType = 'Veg';
      else if (dietType === 'Eggetarian') filter.dietType = { $in: ['Veg', 'Eggetarian'] };
      else if (dietType === 'Non-Veg') filter.dietType = 'Non-Veg';
    }
    if (mealType && mealType !== 'All') {
      filter.mealType = { $in: [mealType, 'Both'] };
    }
    if (macroClass && macroClass !== 'All') {
      filter.predictedClass = macroClass;
    }
    if (craving) {
      filter.cravingTags = { $regex: craving, $options: 'i' };
    }
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { category: { $regex: search, $options: 'i' } },
        { cravingTags: { $regex: search, $options: 'i' } },
      ];
    }

    const items = await MenuItem.find(filter).sort({ createdAt: -1 }).lean();
    res.json({ count: items.length, items });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch menu.', error: err.message });
  }
});

// POST /api/menu — protected (only logged-in users with an account)
router.post('/', protect, async (req, res) => {
  try {
    const payload = { ...req.body };
    payload.predictedClass = deriveMacroLabel(payload);
    payload.createdBy = req.user._id;
    payload.authorName = req.user.name;

    if (typeof payload.ingredients === 'string') {
      payload.ingredients = payload.ingredients.split('\n').map((s) => s.trim()).filter(Boolean);
    }
    if (typeof payload.recipeSteps === 'string') {
      payload.recipeSteps = payload.recipeSteps.split('\n').map((s) => s.trim()).filter(Boolean);
    }
    if (typeof payload.cravingTags === 'string') {
      payload.cravingTags = payload.cravingTags.split(',').map((s) => s.trim().toLowerCase()).filter(Boolean);
    }

    const item = await MenuItem.create(payload);

    // Retrain ML model with updated menu items
    const allItems = await MenuItem.find().lean();
    const modelStats = trainModel(allItems);

    res.status(201).json({
      item,
      modelRetrained: true,
      modelStats: {
        sampleCount: modelStats.sampleCount,
        accuracy: modelStats.accuracy,
        trainedAt: modelStats.trainedAt,
      },
    });
  } catch (err) {
    res.status(400).json({ message: 'Failed to create menu item.', error: err.message });
  }
});

// PUT /api/menu/:id — protected (only logged-in users with an account)
router.put('/:id', protect, async (req, res) => {
  try {
    const existing = await MenuItem.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({ message: 'Menu item not found.' });
    }

    const updates = { ...req.body };
    if (typeof updates.ingredients === 'string') {
      updates.ingredients = updates.ingredients.split('\n').map((s) => s.trim()).filter(Boolean);
    }
    if (typeof updates.recipeSteps === 'string') {
      updates.recipeSteps = updates.recipeSteps.split('\n').map((s) => s.trim()).filter(Boolean);
    }
    if (typeof updates.cravingTags === 'string') {
      updates.cravingTags = updates.cravingTags.split(',').map((s) => s.trim().toLowerCase()).filter(Boolean);
    }

    const merged = { ...existing.toObject(), ...updates };
    updates.predictedClass = deriveMacroLabel(merged);

    const updated = await MenuItem.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

    const allItems = await MenuItem.find().lean();
    const modelStats = trainModel(allItems);

    res.json({
      item: updated,
      modelRetrained: true,
      modelStats: {
        sampleCount: modelStats.sampleCount,
        accuracy: modelStats.accuracy,
        trainedAt: modelStats.trainedAt,
      },
    });
  } catch (err) {
    res.status(400).json({ message: 'Failed to update menu item.', error: err.message });
  }
});

// DELETE /api/menu/:id — protected (only logged-in users with an account)
router.delete('/:id', protect, async (req, res) => {
  try {
    const deleted = await MenuItem.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Menu item not found.' });
    }

    const allItems = await MenuItem.find().lean();
    if (allItems.length > 0) {
      trainModel(allItems);
    } else {
      loadModel([]);
    }

    res.json({ message: 'Menu item deleted.', id: req.params.id });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete menu item.', error: err.message });
  }
});

module.exports = router;
