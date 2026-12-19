const indianRecipes = require('../data/indianRecipes');
const { deriveMacroLabel } = require('../ml/menuPredictor');

// In-memory store used automatically when MONGO_URI is not configured on Vercel
const memoryStore = {
  users: [],
  plans: [],
  menuItems: indianRecipes.map((item, idx) => ({
    ...item,
    _id: `mem_${idx + 1}`,
    predictedClass: deriveMacroLabel(item),
    authorName: 'Dalgorithm Kitchen',
    createdAt: new Date().toISOString(),
  })),
};

module.exports = memoryStore;
