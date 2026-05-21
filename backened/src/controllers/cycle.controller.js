const Cycle = require('../models/Cycle.model');
const CompetencyFramework = require('../models/Competency.model');
const Review = require('../models/Review.model');
const User = require('../models/User.model');

exports.createCycle = async (req, res) => {
  try {
    const cycle = await Cycle.create({ ...req.body, createdBy: req.user._id });
    res.status(201).json({ success: true, data: { cycle } });
  } catch (error) {
    console.error('Create cycle error:', error);
    res.status(500).json({ success: false, message: 'Failed to create cycle.' });
  }
};

exports.getCycles = async (req, res) => {
  try {
    const cycles = await Cycle.find({ isArchived: false })
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 });
    res.json({ success: true, data: { cycles } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to get cycles.' });
  }
};

exports.getCycleById = async (req, res) => {
  try {
    const cycle = await Cycle.findById(req.params.id)
      .populate('createdBy', 'name email')
      .populate('competencyFrameworkId');
    if (!cycle) return res.status(404).json({ success: false, message: 'Cycle not found' });
    res.json({ success: true, data: { cycle } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to get cycle.' });
  }
};

exports.updateCycle = async (req, res) => {
  try {
    const cycle = await Cycle.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!cycle) return res.status(404).json({ success: false, message: 'Cycle not found' });
    res.json({ success: true, data: { cycle } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to update cycle.' });
  }
};

exports.archiveCycle = async (req, res) => {
  try {
    const cycle = await Cycle.findByIdAndUpdate(req.params.id, { isArchived: true }, { new: true });
    if (!cycle) return res.status(404).json({ success: false, message: 'Cycle not found' });
    res.json({ success: true, message: 'Cycle archived.' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to archive cycle.' });
  }
};

exports.getCompletionStats = async (req, res) => {
  try {
    const cycleId = req.params.id;
    const cycle = await Cycle.findById(cycleId);
    if (!cycle) return res.status(404).json({ success: false, message: 'Cycle not found' });

    const totalUsers = await User.countDocuments({ isActive: true, role: { $ne: 'hr' } });
    const selfDone = await Review.countDocuments({ cycleId, type: 'self', status: 'submitted' });
    const peerDone = await Review.countDocuments({ cycleId, type: 'peer', status: 'submitted' });
    const mgrDone = await Review.countDocuments({ cycleId, type: 'manager', status: 'submitted' });

    res.json({
      success: true,
      data: {
        stats: {
          totalUsers,
          selfAssessment: { completed: selfDone, total: totalUsers, percent: totalUsers ? Math.round((selfDone / totalUsers) * 100) : 0 },
          peerReview: { completed: peerDone, total: totalUsers * 3, percent: totalUsers ? Math.round((peerDone / (totalUsers * 3)) * 100) : 0 },
          managerEval: { completed: mgrDone, total: totalUsers, percent: totalUsers ? Math.round((mgrDone / totalUsers) * 100) : 0 },
        },
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to get stats.' });
  }
};
