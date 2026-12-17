const fs = require('fs');
const path = require('path');

const MODEL_PATH = path.join(__dirname, 'trained_model.json');

const MACRO_CLASSES = ['high-protein', 'high-fat', 'low-carb', 'high-fiber', 'balanced'];

/**
 * Derive ground-truth nutritional profile label for training.
 */
function deriveMacroLabel(item) {
  const cal = Math.max(Number(item.calories) || 1, 1);
  const p = Number(item.protein) || 0;
  const c = Number(item.carbs) || 0;
  const f = Number(item.fat) || 0;
  const fib = Number(item.fiber) || 0;

  const pRatio = (p * 4) / cal;
  const cRatio = (c * 4) / cal;
  const fRatio = (f * 9) / cal;

  if (pRatio >= 0.24 || p >= 20) return 'high-protein';
  if (fRatio >= 0.50 || (f >= 20 && pRatio < 0.24)) return 'high-fat';
  if (c <= 15 && cRatio <= 0.52 && fib < 5) return 'low-carb';
  if (fib >= 5) return 'high-fiber';
  return 'balanced';
}

/**
 * Extract 9-dimensional numeric feature vector for a dish.
 */
function extractFeatures(item) {
  const cal = Math.max(Number(item.calories) || 1, 1);
  const p = Number(item.protein) || 0;
  const c = Number(item.carbs) || 0;
  const f = Number(item.fat) || 0;
  const fib = Number(item.fiber) || 0;
  const prep = Number(item.prepTime) || 20;

  const pRatio = (p * 4) / cal;
  const cRatio = (c * 4) / cal;
  const fRatio = (f * 9) / cal;

  return [cal, p, c, f, fib, pRatio, cRatio, fRatio, prep];
}

function fitScaler(vectors) {
  const dims = vectors[0].length;
  const means = new Array(dims).fill(0);
  const stds = new Array(dims).fill(0);

  for (const vec of vectors) {
    for (let i = 0; i < dims; i++) means[i] += vec[i];
  }
  for (let i = 0; i < dims; i++) means[i] /= vectors.length;

  for (const vec of vectors) {
    for (let i = 0; i < dims; i++) {
      stds[i] += Math.pow(vec[i] - means[i], 2);
    }
  }
  for (let i = 0; i < dims; i++) {
    stds[i] = Math.sqrt(stds[i] / vectors.length) || 1;
  }

  return { means, stds };
}

function transformVector(vec, scaler) {
  return vec.map((v, i) => (v - scaler.means[i]) / scaler.stds[i]);
}

function euclideanDistance(a, b, weights = null) {
  let sum = 0;
  for (let i = 0; i < a.length; i++) {
    const w = weights ? weights[i] : 1;
    const diff = a[i] - b[i];
    sum += w * diff * diff;
  }
  return Math.sqrt(sum);
}

/**
 * Train Centroid + KNN Macro Classifier on all available Indian menu items.
 */
function trainModel(items) {
  if (!items || items.length === 0) {
    throw new Error('Cannot train ML model with empty dataset.');
  }

  const rawVectors = items.map(extractFeatures);
  const labels = items.map(deriveMacroLabel);
  const scaler = fitScaler(rawVectors);
  const scaledVectors = rawVectors.map((v) => transformVector(v, scaler));

  // Compute class centroids in standardized space
  const centroids = {};
  const classCounts = {};

  for (const cls of MACRO_CLASSES) {
    const members = scaledVectors.filter((_, idx) => labels[idx] === cls);
    classCounts[cls] = members.length;
    if (members.length > 0) {
      const centroid = new Array(scaledVectors[0].length).fill(0);
      for (const m of members) {
        for (let i = 0; i < centroid.length; i++) centroid[i] += m[i];
      }
      for (let i = 0; i < centroid.length; i++) centroid[i] /= members.length;
      centroids[cls] = centroid;
    }
  }

  // Evaluate Leave-One-Out Cross-Validation (k=3 KNN in scaled space)
  let correct = 0;
  const k = Math.min(3, Math.max(1, items.length - 1));

  for (let i = 0; i < scaledVectors.length; i++) {
    const neighbors = [];
    for (let j = 0; j < scaledVectors.length; j++) {
      if (i === j) continue;
      neighbors.push({
        dist: euclideanDistance(scaledVectors[i], scaledVectors[j]),
        label: labels[j],
      });
    }
    neighbors.sort((a, b) => a.dist - b.dist);
    const topK = neighbors.slice(0, k);
    const votes = {};
    for (const n of topK) {
      votes[n.label] = (votes[n.label] || 0) + 1 / (n.dist + 0.05);
    }
    const predicted = Object.entries(votes).sort((a, b) => b[1] - a[1])[0][0];
    if (predicted === labels[i]) correct++;
  }

  const accuracy = Number(((correct / items.length) * 100).toFixed(1));

  // Category distribution stats
  const categoryStats = {};
  for (const item of items) {
    categoryStats[item.category] = (categoryStats[item.category] || 0) + 1;
  }

  const modelArtifact = {
    version: '1.0.0',
    trainedAt: new Date().toISOString(),
    sampleCount: items.length,
    features: [
      'calories',
      'protein',
      'carbs',
      'fat',
      'fiber',
      'proteinRatio',
      'carbRatio',
      'fatRatio',
      'prepTime',
    ],
    accuracy,
    scaler,
    centroids,
    classCounts,
    categoryStats,
  };

  fs.writeFileSync(MODEL_PATH, JSON.stringify(modelArtifact, null, 2));
  return modelArtifact;
}

function loadModel(fallbackItems = null) {
  if (fs.existsSync(MODEL_PATH)) {
    try {
      return JSON.parse(fs.readFileSync(MODEL_PATH, 'utf-8'));
    } catch {
      // Fall through to retrain if file is corrupted
    }
  }
  if (fallbackItems && fallbackItems.length > 0) {
    return trainModel(fallbackItems);
  }
  return null;
}

function classifyDish(item, model) {
  if (!model || !model.scaler) {
    return deriveMacroLabel(item);
  }
  const vec = transformVector(extractFeatures(item), model.scaler);
  let bestClass = 'balanced';
  let bestDist = Infinity;

  for (const [cls, centroid] of Object.entries(model.centroids)) {
    const dist = euclideanDistance(vec, centroid);
    if (dist < bestDist) {
      bestDist = dist;
      bestClass = cls;
    }
  }
  return bestClass;
}

function getCurrentSeason() {
  const month = new Date().getMonth() + 1; // 1-12
  if (month >= 3 && month <= 6) return 'Summer';
  if (month >= 7 && month <= 10) return 'Monsoon';
  return 'Winter';
}

function isDishInSeason(item, season) {
  if (!season || season === 'All') return true;
  const itemSeasons = item.seasons && item.seasons.length > 0 ? item.seasons : ['All-Season'];
  return itemSeasons.includes('All-Season') || itemSeasons.includes(season);
}

/**
 * Predict & rank dishes based on user's macro goal, numeric targets, mealType, diet, cuisine, season, and craving.
 */
function predictDishes(items, query = {}, model = null) {
  const activeModel = model || loadModel(items);
  const {
    macroPriority = 'balanced',
    targetProtein,
    targetCarbs,
    targetFat,
    targetCalories,
    mealType = 'All',
    dietType = 'All',
    cuisine = 'All',
    season = getCurrentSeason(),
    strictSeason = true,
    category = 'All',
    spiceLevel = 'All',
    craving = '',
  } = query;

  // Filter by hard constraints if specified
  let candidates = items.filter((item) => {
    if (mealType !== 'All' && item.mealType !== 'Both' && item.mealType !== mealType) {
      return false;
    }
    if (dietType !== 'All') {
      if (dietType === 'Veg' && item.dietType !== 'Veg') return false;
      if (dietType === 'Eggetarian' && item.dietType === 'Non-Veg') return false;
      if (dietType === 'Non-Veg' && item.dietType !== 'Non-Veg') return false;
    }
    if (cuisine !== 'All' && (item.cuisine || 'Indian') !== cuisine) {
      return false;
    }
    if (strictSeason && !isDishInSeason(item, season)) {
      return false;
    }
    if (category !== 'All' && item.category !== category) {
      return false;
    }
    if (spiceLevel !== 'All' && item.spiceLevel !== spiceLevel) {
      return false;
    }
    return true;
  });

  // Fallback if filters are too strict
  if (candidates.length === 0) {
    candidates = items.filter((item) => {
      if (dietType === 'Veg' && item.dietType !== 'Veg') return false;
      if (dietType === 'Non-Veg' && item.dietType !== 'Non-Veg') return false;
      return true;
    });
    if (candidates.length === 0) candidates = items;
  }

  // Build target standardized vector
  const hasNumericTargets =
    targetProtein !== undefined ||
    targetCarbs !== undefined ||
    targetFat !== undefined ||
    targetCalories !== undefined;

  let targetScaled = null;
  let featureWeights = [1, 1.5, 1.2, 1.2, 1.0, 2.0, 1.5, 1.5, 0.3];

  if (hasNumericTargets && activeModel) {
    const cal = Number(targetCalories) || 300;
    const p = Number(targetProtein) || 18;
    const c = Number(targetCarbs) || 25;
    const f = Number(targetFat) || 12;
    const fib = 5;
    const pseudo = {
      calories: cal,
      protein: p,
      carbs: c,
      fat: f,
      fiber: fib,
      prepTime: 25,
    };
    targetScaled = transformVector(extractFeatures(pseudo), activeModel.scaler);
  } else if (activeModel && activeModel.centroids[macroPriority]) {
    targetScaled = activeModel.centroids[macroPriority];
  }

  // Adjust weights based on macroPriority
  if (macroPriority === 'high-protein') {
    featureWeights = [0.6, 3.0, 0.8, 0.6, 0.8, 3.2, 0.8, 0.6, 0.2];
  } else if (macroPriority === 'high-fat') {
    featureWeights = [0.6, 0.8, 1.0, 3.0, 0.6, 0.8, 1.0, 3.2, 0.2];
  } else if (macroPriority === 'low-carb') {
    featureWeights = [0.8, 1.5, 3.0, 1.0, 1.0, 1.5, 3.2, 1.0, 0.2];
  } else if (macroPriority === 'high-fiber') {
    featureWeights = [0.6, 1.0, 0.8, 0.6, 3.5, 1.0, 0.8, 0.6, 0.2];
  }

  const cravingLower = (craving || '').trim().toLowerCase();

  const scored = candidates.map((item) => {
    const scaled = activeModel
      ? transformVector(extractFeatures(item), activeModel.scaler)
      : extractFeatures(item);

    let dist = 1.5;
    if (targetScaled) {
      dist = euclideanDistance(scaled, targetScaled, featureWeights);
    }

    // Convert distance to 0-100 similarity score using RBF kernel
    let mlScore = Math.exp(-0.16 * dist) * 88;

    // Bonus for exact macro class match
    const predictedClass = classifyDish(item, activeModel);
    if (macroPriority !== 'balanced' && macroPriority !== 'custom' && predictedClass === macroPriority) {
      mlScore += 8;
    }

    // Macro magnitude tie-breaker for directional goals
    if (macroPriority === 'high-protein') {
      mlScore += Math.min(8, (Number(item.protein) || 0) / 5);
    } else if (macroPriority === 'high-fat') {
      mlScore += Math.min(8, (Number(item.fat) || 0) / 4);
    } else if (macroPriority === 'low-carb') {
      mlScore += Math.max(0, 6 - (Number(item.carbs) || 0) / 4);
    } else if (macroPriority === 'high-fiber') {
      mlScore += Math.min(8, (Number(item.fiber) || 0) / 1.5);
    }

    // Bonus for craving / mood keyword match
    const tags = (item.cravingTags || []).map((t) => t.toLowerCase());
    if (cravingLower) {
      const tagHit = tags.some((t) => t.includes(cravingLower) || cravingLower.includes(t));
      const textHit =
        item.name.toLowerCase().includes(cravingLower) ||
        item.category.toLowerCase().includes(cravingLower);
      if (tagHit || textHit) {
        mlScore += 15;
      }
    }

    const inSeason = isDishInSeason(item, season);
    if (season !== 'All' && (item.seasons || []).includes(season)) {
      mlScore += 4;
    }

    mlScore = Math.min(99, Math.max(35, Math.round(mlScore)));

    const cal = Math.max(item.calories || 1, 1);
    const pPct = Math.round(((item.protein * 4) / cal) * 100);
    const fPct = Math.round(((item.fat * 9) / cal) * 100);

    const reasons = [];
    if (predictedClass === 'high-protein' || pPct >= 22) {
      reasons.push(`High protein (${item.protein}g • ${pPct}% kcal)`);
    } else if (predictedClass === 'high-fat' || fPct >= 48) {
      reasons.push(`Rich in fats (${item.fat}g • ${fPct}% kcal)`);
    } else if (predictedClass === 'low-carb' || item.carbs <= 14) {
      reasons.push(`Low carb (${item.carbs}g carbs)`);
    } else if (predictedClass === 'high-fiber' || item.fiber >= 6) {
      reasons.push(`High fiber (${item.fiber}g fiber)`);
    } else {
      reasons.push(`Balanced macro profile`);
    }
    reasons.push(`${item.cuisine || 'Indian'} • ${item.category}`);
    if (season !== 'All') {
      reasons.push(inSeason ? `In-season (${season})` : 'Off-season');
    }

    return {
      ...item,
      inSeason,
      predictedClass,
      mlScore,
      matchReason: reasons.join(' · '),
    };
  });

  scored.sort((a, b) => b.mlScore - a.mlScore);
  return scored;
}

/**
 * Generate a 7-day (Monday - Sunday) Indian Lunch & Dinner meal plan.
 */
function generateWeeklyPlan(items, options = {}, model = null) {
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const {
    macroPriority = 'balanced',
    dietType = 'All',
    cuisine = 'All',
    season = getCurrentSeason(),
    craving = '',
  } = options;

  const lunchRanked = predictDishes(
    items,
    { macroPriority, dietType, cuisine, season, strictSeason: true, mealType: 'Lunch', craving },
    model
  );
  const dinnerRanked = predictDishes(
    items,
    { macroPriority, dietType, cuisine, season, strictSeason: true, mealType: 'Dinner', craving },
    model
  );

  const usedCounts = {};
  const recentCategories = [];

  function pickNext(rankedPool, fallbackPool) {
    const pool = rankedPool.length > 0 ? rankedPool : fallbackPool;
    let best = pool[0];
    let bestAdjusted = -Infinity;

    for (const candidate of pool) {
      const id = String(candidate._id || candidate.name);
      const repeats = usedCounts[id] || 0;
      const catRepeat = recentCategories.slice(-2).includes(candidate.category) ? 1 : 0;
      const adjusted = candidate.mlScore - repeats * 28 - catRepeat * 10;
      if (adjusted > bestAdjusted) {
        bestAdjusted = adjusted;
        best = candidate;
      }
    }

    const bestId = String(best._id || best.name);
    usedCounts[bestId] = (usedCounts[bestId] || 0) + 1;
    recentCategories.push(best.category);
    return best;
  }

  const plan = days.map((day) => {
    const lunch = pickNext(lunchRanked, items);
    const dinner = pickNext(dinnerRanked, items);

    return {
      day,
      lunch: {
        _id: lunch._id,
        name: lunch.name,
        category: lunch.category,
        dietType: lunch.dietType,
        calories: lunch.calories,
        protein: lunch.protein,
        carbs: lunch.carbs,
        fat: lunch.fat,
        fiber: lunch.fiber,
        mlScore: lunch.mlScore,
        predictedClass: lunch.predictedClass,
      },
      dinner: {
        _id: dinner._id,
        name: dinner.name,
        category: dinner.category,
        dietType: dinner.dietType,
        calories: dinner.calories,
        protein: dinner.protein,
        carbs: dinner.carbs,
        fat: dinner.fat,
        fiber: dinner.fiber,
        mlScore: dinner.mlScore,
        predictedClass: dinner.predictedClass,
      },
      dailyTotals: {
        calories: (lunch.calories || 0) + (dinner.calories || 0),
        protein: (lunch.protein || 0) + (dinner.protein || 0),
        carbs: (lunch.carbs || 0) + (dinner.carbs || 0),
        fat: (lunch.fat || 0) + (dinner.fat || 0),
        fiber: (lunch.fiber || 0) + (dinner.fiber || 0),
      },
    };
  });

  return plan;
}

module.exports = {
  MACRO_CLASSES,
  getCurrentSeason,
  isDishInSeason,
  deriveMacroLabel,
  trainModel,
  loadModel,
  classifyDish,
  predictDishes,
  generateWeeklyPlan,
};
