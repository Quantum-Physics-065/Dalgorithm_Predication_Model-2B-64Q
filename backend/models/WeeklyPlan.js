const mongoose = require('mongoose');

const weeklyPlanSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, default: 'My Weekly Indian Menu' },
    macroPriority: { type: String, default: 'balanced' },
    dietType: { type: String, default: 'All' },
    days: [
      {
        day: String,
        lunch: mongoose.Schema.Types.Mixed,
        dinner: mongoose.Schema.Types.Mixed,
        dailyTotals: {
          calories: Number,
          protein: Number,
          carbs: Number,
          fat: Number,
          fiber: Number,
        },
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model('WeeklyPlan', weeklyPlanSchema);
