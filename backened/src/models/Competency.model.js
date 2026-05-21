const mongoose = require('mongoose');

const competencySchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  weight: { type: Number, required: true },
  applicableRoles: [{ type: String }],
});

const frameworkSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    competencies: [competencySchema],
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('CompetencyFramework', frameworkSchema);
