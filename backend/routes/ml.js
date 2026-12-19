const express = require('express');
const mongoose = require('mongoose');
const MenuItem = require('../models/MenuItem');
const memoryStore = require('../data/memoryStore');
const {
  trainModel,
  loadModel,
  predictDishes,
  generateWeeklyPlan,
  deriveMacroLabel,
  getCurrentSeason,
} = require('../ml/menuPredictor');

const router = express.Router();

async function getAllMenuItems() {
  if (mongoose.connection.readyState === 1) {
    return MenuItem.find().lean();
  }
  return memoryStore.menuItems;
}

// GET /api/ml/status — get trained ML model metadata & metrics
router.get('/status', async (req, res) => {
  try {
    const items = await getAllMenuItems();
    const model = loadModel(items);
    res.json({
      status: 'ready',
      currentSeason: getCurrentSeason(),
      version: model.version,
      trainedAt: model.trainedAt,
      sampleCount: model.sampleCount,
      accuracy: model.accuracy,
      features: model.features,
      classCounts: model.classCounts,
      categoryStats: model.categoryStats,
    });
  } catch (err) {
    res.status(500).json({ message: 'Failed to read ML model status.', error: err.message });
  }
});

// POST /api/ml/train — explicitly train/retrain model on current DB items
router.post('/train', async (req, res) => {
  try {
    const items = await getAllMenuItems();
    if (items.length === 0) {
      return res.status(400).json({ message: 'No menu items found to train on.' });
    }
    const artifact = trainModel(items);
    res.json({
      message: 'ML model retrained successfully on Indian menu dataset.',
      version: artifact.version,
      trainedAt: artifact.trainedAt,
      sampleCount: artifact.sampleCount,
      accuracy: artifact.accuracy,
      classCounts: artifact.classCounts,
      categoryStats: artifact.categoryStats,
    });
  } catch (err) {
    res.status(500).json({ message: 'Model training failed.', error: err.message });
  }
});

// POST /api/ml/predict — rank dishes for user's macro goal, numeric targets, craving, mealTime
router.post('/predict', async (req, res) => {
  try {
    const items = await getAllMenuItems();
    const model = loadModel(items);
    const ranked = predictDishes(items, req.body || {}, model);

    // Group top recommendations by category for easy browsing
    const byCategory = {};
    for (const dish of ranked) {
      if (!byCategory[dish.category]) byCategory[dish.category] = [];
      byCategory[dish.category].push(dish);
    }

    res.json({
      totalMatched: ranked.length,
      topPicks: ranked.slice(0, 8),
      allRanked: ranked,
      byCategory,
      modelAccuracy: model.accuracy,
    });
  } catch (err) {
    res.status(500).json({ message: 'Prediction failed.', error: err.message });
  }
});

// POST /api/ml/weekly-plan — generate a 7-day Lunch & Dinner Indian meal plan
router.post('/weekly-plan', async (req, res) => {
  try {
    const items = await getAllMenuItems();
    const model = loadModel(items);
    const plan = generateWeeklyPlan(items, req.body || {}, model);

    const weeklySummary = plan.reduce(
      (acc, d) => {
        acc.calories += d.dailyTotals.calories;
        acc.protein += d.dailyTotals.protein;
        acc.carbs += d.dailyTotals.carbs;
        acc.fat += d.dailyTotals.fat;
        acc.fiber += d.dailyTotals.fiber;
        acc.estimatedPrice += d.dailyTotals.estimatedPrice || 0;
        return acc;
      },
      { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0, estimatedPrice: 0 }
    );

    res.json({
      macroPriority: req.body?.macroPriority || 'balanced',
      dietType: req.body?.dietType || 'All',
      days: plan,
      weeklyTotalPrice: weeklySummary.estimatedPrice,
      weeklyAverages: {
        calories: Math.round(weeklySummary.calories / 7),
        protein: Math.round(weeklySummary.protein / 7),
        carbs: Math.round(weeklySummary.carbs / 7),
        fat: Math.round(weeklySummary.fat / 7),
        fiber: Math.round(weeklySummary.fiber / 7),
        estimatedPrice: Math.round(weeklySummary.estimatedPrice / 7),
      },
    });
  } catch (err) {
    res.status(500).json({ message: 'Failed to generate weekly plan.', error: err.message });
  }
});

// POST /api/ml/classify-preview — live preview of ML macro class for user-entered macros
router.post('/classify-preview', (req, res) => {
  const predictedClass = deriveMacroLabel(req.body || {});
  res.json({ predictedClass });
});

module.exports = router;
