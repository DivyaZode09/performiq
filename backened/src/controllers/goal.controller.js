const Goal = require('../models/Goal.model');
const User = require('../models/User.model');

exports.createGoal = async (req, res) => {
  try {
    const goal = await Goal.create({ ...req.body, ownerId: req.user._id });
    res.status(201).json({ success: true, data: { goal } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to create goal.' });
  }
};

exports.getMyGoals = async (req, res) => {
  try {
    const goals = await Goal.find({ ownerId: req.user._id, isArchived: false }).sort({ createdAt: -1 });
    res.json({ success: true, data: { goals } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to get goals.' });
  }
};

exports.updateGoal = async (req, res) => {
  try {
    const goal = await Goal.findOneAndUpdate(
      { _id: req.params.id, ownerId: req.user._id },
      req.body,
      { new: true }
    );
    if (!goal) return res.status(404).json({ success: false, message: 'Goal not found.' });
    res.json({ success: true, data: { goal } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to update goal.' });
  }
};

exports.archiveGoal = async (req, res) => {
  try {
    const goal = await Goal.findOneAndUpdate(
      { _id: req.params.id, ownerId: req.user._id },
      { isArchived: true },
      { new: true }
    );
    if (!goal) return res.status(404).json({ success: false, message: 'Goal not found.' });
    res.json({ success: true, message: 'Goal archived.' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to archive goal.' });
  }
};

exports.addCheckIn = async (req, res) => {
  try {
    const goal = await Goal.findById(req.params.id);
    if (!goal) return res.status(404).json({ success: false, message: 'Goal not found.' });

    goal.checkIns.push({ note: req.body.note, progress: req.body.progress, createdAt: new Date() });
    goal.progress = req.body.progress;
    if (req.body.status) goal.status = req.body.status;
    await goal.save();

    res.json({ success: true, data: { goal } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to add check-in.' });
  }
};

exports.getTeamGoals = async (req, res) => {
  try {
    const directReports = await User.find({ managerId: req.user._id }).select('_id');
    const ids = directReports.map((u) => u._id);
    ids.push(req.user._id);
    const goals = await Goal.find({ ownerId: { $in: ids }, isArchived: false })
      .populate('ownerId', 'name email department')
      .sort({ createdAt: -1 });
    res.json({ success: true, data: { goals } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to get team goals.' });
  }
};

exports.getCompanyOKRs = async (req, res) => {
  try {
    const goals = await Goal.find({ category: 'company_okr', isArchived: false })
      .populate('ownerId', 'name email')
      .sort({ createdAt: -1 });
    res.json({ success: true, data: { goals } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to get company OKRs.' });
  }
};
