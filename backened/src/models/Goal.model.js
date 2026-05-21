const mongoose = require('mongoose');

const goalSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    category: {
      type: String,
      enum: ['personal_dev', 'team', 'company_okr'],
      default: 'personal_dev',
    },
    linkedOKRId: { type: mongoose.Schema.Types.ObjectId, ref: 'Goal', default: null },
    dueDate: { type: Date },
    progress: { type: Number, min: 0, max: 100, default: 0 },
    status: {
      type: String,
      enum: ['not_started', 'in_progress', 'at_risk', 'completed', 'dropped'],
      default: 'not_started',
    },
    checkIns: [
      {
        note: { type: String },
        progress: { type: Number },
        createdAt: { type: Date, default: Date.now },
      },
    ],
    isArchived: { type: Boolean, default: false },
  },
  { timestamps: true }
);

goalSchema.index({ ownerId: 1 });

module.exports = mongoose.model('Goal', goalSchema);
