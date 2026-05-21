const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema(
  {
    cycleId: { type: mongoose.Schema.Types.ObjectId, ref: 'Cycle', required: true },
    revieweeId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    reviewerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    type: { type: String, enum: ['self', 'peer', 'manager'], required: true },
    status: { type: String, enum: ['draft', 'submitted'], default: 'draft' },
    competencyRatings: [
      {
        competencyId: { type: mongoose.Schema.Types.ObjectId },
        rating: { type: Number, min: 1, max: 10 },
        comment: { type: String },
      },
    ],
    freeText: {
      accomplishments: { type: String, default: '' },
      areasForGrowth: { type: String, default: '' },
      supportNeeded: { type: String, default: '' },
    },
    overallScore: { type: Number, default: 0 },
    improvementPlan: {
      areas: { type: String, default: '' },
      actionSteps: { type: String, default: '' },
      support: { type: String, default: '' },
      timeline: { type: String, default: '' },
      status: { type: String, enum: ['draft', 'shared', 'in_progress', 'completed'], default: 'draft' },
    },
    privateNotes: { type: String, default: '' },
    submittedAt: { type: Date },
  },
  { timestamps: true }
);

// Indexes for performance
reviewSchema.index({ cycleId: 1, revieweeId: 1, type: 1 });
reviewSchema.index({ cycleId: 1, reviewerId: 1 });

module.exports = mongoose.model('Review', reviewSchema);
