const mongoose = require('mongoose');

const menuItemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: [
        'Eggs',
        'Vegetables',
        'Soup',
        'Dal & Lentils',
        'Paneer & Dairy',
        'Chicken & Meat',
        'Rice & Roti',
        'Salads & Raita',
        'Italian',
        'Worldwide',
        'Other',
      ],
    },
    cuisine: {
      type: String,
      enum: ['Indian', 'Italian', 'Worldwide'],
      default: 'Indian',
    },
    seasons: {
      type: [String],
      enum: ['Winter', 'Summer', 'Monsoon', 'All-Season'],
      default: ['All-Season'],
    },
    localMarketNote: {
      type: String,
      default: 'Available year-round in local markets',
    },
    imageUrl: {
      type: String,
      default: '',
    },
    estimatedPrice: {
      type: Number,
      default: 90,
      min: 0,
    },
    mealType: {
      type: String,
      enum: ['Lunch', 'Dinner', 'Both'],
      default: 'Both',
    },
    dietType: {
      type: String,
      enum: ['Veg', 'Eggetarian', 'Non-Veg'],
      default: 'Veg',
    },
    calories: { type: Number, required: true, min: 0 },
    protein: { type: Number, required: true, min: 0 },
    carbs: { type: Number, required: true, min: 0 },
    fat: { type: Number, required: true, min: 0 },
    fiber: { type: Number, default: 2, min: 0 },
    prepTime: { type: Number, default: 25, min: 1 },
    spiceLevel: {
      type: String,
      enum: ['Mild', 'Medium', 'Spicy'],
      default: 'Medium',
    },
    cravingTags: [{ type: String }],
    ingredients: [{ type: String }],
    recipeSteps: [{ type: String }],
    predictedClass: { type: String, default: 'balanced' },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    authorName: { type: String, default: 'Dalgorithm Kitchen' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('MenuItem', menuItemSchema);
