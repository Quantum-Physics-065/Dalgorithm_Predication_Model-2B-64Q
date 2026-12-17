const indianRecipes = require('../data/indianRecipes');
const { trainModel } = require('./menuPredictor');

const artifact = trainModel(indianRecipes);
console.log('=== Dalgorithm ML Model Trained Successfully ===');
console.log(`Samples: ${artifact.sampleCount}`);
console.log(`LOO-CV Accuracy: ${artifact.accuracy}%`);
console.log('Class Distribution:', artifact.classCounts);
console.log('Categories:', artifact.categoryStats);
