const express = require('express');
const mongoose = require('mongoose');
const MenuItem = require('../models/MenuItem');
const memoryStore = require('../data/memoryStore');
const { protect } = require('../middleware/auth');
const { deriveMacroLabel, trainModel, loadModel } = require('../ml/menuPredictor');

const router = express.Router();

function isDbReady() {
  return mongoose.connection.readyState === 1;
}

function filterInMemory(items, query) {
  const { category, cuisine, season, mealType, dietType, macroClass, search, craving } = query;
  return items.filter((item) => {
    if (category && category !== 'All' && item.category !== category) return false;
    if (cuisine && cuisine !== 'All' && (item.cuisine || 'Indian') !== cuisine) return false;
    if (season && season !== 'All') {
      const s = item.seasons && item.seasons.length > 0 ? item.seasons : ['All-Season'];
      if (!s.includes(season) && !s.includes('All-Season')) return false;
    }
    if (dietType && dietType !== 'All') {
      if (dietType === 'Veg' && item.dietType !== 'Veg') return false;
      if (dietType === 'Eggetarian' && item.dietType === 'Non-Veg') return false;
      if (dietType === 'Non-Veg' && item.dietType !== 'Non-Veg') return false;
    }
    if (mealType && mealType !== 'All' && item.mealType !== 'Both' && item.mealType !== mealType) return false;
    if (macroClass && macroClass !== 'All' && item.predictedClass !== macroClass) return false;
    if (craving) {
      const re = new RegExp(craving, 'i');
      if (!(item.cravingTags || []).some((t) => re.test(t))) return false;
    }
    if (search) {
      const re = new RegExp(search, 'i');
      const hit =
        re.test(item.name) ||
        re.test(item.category) ||
        (item.cravingTags || []).some((t) => re.test(t));
      if (!hit) return false;
    }
    return true;
  });
}

// GET /api/menu — public browsing with filters
router.get('/', async (req, res) => {
  try {
    if (isDbReady()) {
      const { category, cuisine, season, mealType, dietType, macroClass, search, craving } = req.query;
      const filter = {};
      if (category && category !== 'All') filter.category = category;
      if (cuisine && cuisine !== 'All') filter.cuisine = cuisine;
      if (season && season !== 'All') filter.seasons = { $in: [season, 'All-Season'] };
      if (dietType && dietType !== 'All') {
        if (dietType === 'Veg') filter.dietType = 'Veg';
        else if (dietType === 'Eggetarian') filter.dietType = { $in: ['Veg', 'Eggetarian'] };
        else if (dietType === 'Non-Veg') filter.dietType = 'Non-Veg';
      }
      if (mealType && mealType !== 'All') filter.mealType = { $in: [mealType, 'Both'] };
      if (macroClass && macroClass !== 'All') filter.predictedClass = macroClass;
      if (craving) filter.cravingTags = { $regex: craving, $options: 'i' };
      if (search) {
        filter.$or = [
          { name: { $regex: search, $options: 'i' } },
          { category: { $regex: search, $options: 'i' } },
          { cravingTags: { $regex: search, $options: 'i' } },
        ];
      }
      const items = await MenuItem.find(filter).sort({ createdAt: -1 }).lean();
      return res.json({ count: items.length, items });
    }

    const items = filterInMemory(memoryStore.menuItems, req.query);
    return res.json({ count: items.length, items });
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

    if (isDbReady()) {
      const item = await MenuItem.create(payload);
      const allItems = await MenuItem.find().lean();
      const modelStats = trainModel(allItems);
      return res.status(201).json({
        item,
        modelRetrained: true,
        modelStats: { sampleCount: modelStats.sampleCount, accuracy: modelStats.accuracy, trainedAt: modelStats.trainedAt },
      });
    }

    const newItem = { ...payload, _id: `mem_${Date.now()}`, createdAt: new Date().toISOString() };
    memoryStore.menuItems.unshift(newItem);
    const modelStats = trainModel(memoryStore.menuItems);
    return res.status(201).json({
      item: newItem,
      modelRetrained: true,
      modelStats: { sampleCount: modelStats.sampleCount, accuracy: modelStats.accuracy, trainedAt: modelStats.trainedAt },
    });
  } catch (err) {
    res.status(400).json({ message: 'Failed to create menu item.', error: err.message });
  }
});

// PUT /api/menu/:id — protected
router.put('/:id', protect, async (req, res) => {
  try {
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

    if (isDbReady()) {
      const existing = await MenuItem.findById(req.params.id);
      if (!existing) return res.status(404).json({ message: 'Menu item not found.' });
      updates.predictedClass = deriveMacroLabel({ ...existing.toObject(), ...updates });
      const updated = await MenuItem.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
      const allItems = await MenuItem.find().lean();
      const modelStats = trainModel(allItems);
      return res.json({
        item: updated,
        modelRetrained: true,
        modelStats: { sampleCount: modelStats.sampleCount, accuracy: modelStats.accuracy, trainedAt: modelStats.trainedAt },
      });
    }

    const idx = memoryStore.menuItems.findIndex((i) => String(i._id) === String(req.params.id));
    if (idx === -1) return res.status(404).json({ message: 'Menu item not found.' });
    const merged = { ...memoryStore.menuItems[idx], ...updates };
    merged.predictedClass = deriveMacroLabel(merged);
    memoryStore.menuItems[idx] = merged;
    const modelStats = trainModel(memoryStore.menuItems);
    return res.json({
      item: merged,
      modelRetrained: true,
      modelStats: { sampleCount: modelStats.sampleCount, accuracy: modelStats.accuracy, trainedAt: modelStats.trainedAt },
    });
  } catch (err) {
    res.status(400).json({ message: 'Failed to update menu item.', error: err.message });
  }
});

// DELETE /api/menu/:id — protected
router.delete('/:id', protect, async (req, res) => {
  try {
    if (isDbReady()) {
      const deleted = await MenuItem.findByIdAndDelete(req.params.id);
      if (!deleted) return res.status(404).json({ message: 'Menu item not found.' });
      const allItems = await MenuItem.find().lean();
      if (allItems.length > 0) trainModel(allItems);
      else loadModel([]);
      return res.json({ message: 'Menu item deleted.', id: req.params.id });
    }

    const before = memoryStore.menuItems.length;
    memoryStore.menuItems = memoryStore.menuItems.filter((i) => String(i._id) !== String(req.params.id));
    if (memoryStore.menuItems.length === before) return res.status(404).json({ message: 'Menu item not found.' });
    if (memoryStore.menuItems.length > 0) trainModel(memoryStore.menuItems);
    return res.json({ message: 'Menu item deleted.', id: req.params.id });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete menu item.', error: err.message });
  }
});

module.exports = router;
