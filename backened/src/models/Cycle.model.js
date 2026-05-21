const mongoose = require('mongoose');

const cycleSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    type: { type: String, enum: ['quarterly', 'semi-annual', 'annual'], required: true },
    scope: { type: String, enum: ['all', 'department'], default: 'all' },
    department: { type: String, default: null },
    phases: {
      selfAssessment: { open: Date, close: Date },
      peerReview: { open: Date, close: Date },
      managerEval: { open: Date, close: Date },
      calibration: { open: Date, close: Date },
      resultsPublished: { open: Date },
    },
    currentPhase: {
      type: String,
      enum: ['not_started', 'self_assessment', 'peer_review', 'manager_eval', 'calibration', 'completed'],
      default: 'not_started',
    },
    settings: {
      anonymousPeerReviews: { type: Boolean, default: true },
      minPeerNominations: { type: Number, default: 3 },
      ratingScale: { type: Number, default: 5 },
    },
    competencyFrameworkId: { type: mongoose.Schema.Types.ObjectId, ref: 'CompetencyFramework' },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    isArchived: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Cycle', cycleSchema);
