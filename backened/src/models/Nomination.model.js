const mongoose = require('mongoose');

const nominationSchema = new mongoose.Schema(
  {
    cycleId: { type: mongoose.Schema.Types.ObjectId, ref: 'Cycle', required: true },
    revieweeId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    nominatedPeerIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    approvedByManagerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    status: { type: String, enum: ['pending_approval', 'approved'], default: 'pending_approval' },
  },
  { timestamps: true }
);

nominationSchema.index({ cycleId: 1, revieweeId: 1 });

module.exports = mongoose.model('Nomination', nominationSchema);
