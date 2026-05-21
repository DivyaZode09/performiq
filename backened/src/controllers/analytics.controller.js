const Review = require('../models/Review.model');
const Goal = require('../models/Goal.model');
const User = require('../models/User.model');
const Cycle = require('../models/Cycle.model');
const CompetencyFramework = require('../models/Competency.model');

exports.getDashboardStats = async (req, res) => {
  try {
    const totalEmployees = await User.countDocuments({ isActive: true });
    const totalCycles = await Cycle.countDocuments();
    const activeCycles = await Cycle.countDocuments({ isArchived: false, currentPhase: { $ne: 'completed' } });
    const totalReviews = await Review.countDocuments({ status: 'submitted' });
    const totalGoals = await Goal.countDocuments({ isArchived: false });
    const completedGoals = await Goal.countDocuments({ status: 'completed', isArchived: false });

    res.json({
      success: true,
      data: { totalEmployees, totalCycles, activeCycles, totalReviews, totalGoals, completedGoals },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to get dashboard stats.' });
  }
};

exports.getEmployeeTrends = async (req, res) => {
  try {
    const userId = req.params.userId;
    const reviews = await Review.find({
      revieweeId: userId,
      type: { $in: ['self', 'manager'] },
      status: 'submitted',
    }).populate('cycleId', 'name');

    // Group by cycle
    const cycleMap = {};
    reviews.forEach((r) => {
      const cycleName = r.cycleId?.name || 'Unknown';
      if (!cycleMap[cycleName]) cycleMap[cycleName] = { self: null, manager: null };
      if (r.type === 'self') cycleMap[cycleName].self = r.overallScore;
      if (r.type === 'manager') cycleMap[cycleName].manager = r.overallScore;
    });

    const trends = Object.entries(cycleMap).map(([cycle, scores]) => ({
      cycle,
      selfScore: scores.self ? Math.round(scores.self * 100) / 100 : null,
      managerScore: scores.manager ? Math.round(scores.manager * 100) / 100 : null,
      overallScore: scores.manager || scores.self || 0,
    }));

    res.json({ success: true, data: { trends } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to get trends.' });
  }
};

exports.getTeamHeatmap = async (req, res) => {
  try {
    const directReports = await User.find({ managerId: req.user._id, isActive: true }).select('name');

    const heatmapData = [];
    for (const emp of directReports) {
      const reviews = await Review.find({
        revieweeId: emp._id,
        type: 'manager',
        status: 'submitted',
      });

      const competencyScores = {};
      reviews.forEach((r) => {
        r.competencyRatings.forEach((cr) => {
          if (!competencyScores[cr.competencyId]) competencyScores[cr.competencyId] = [];
          competencyScores[cr.competencyId].push(cr.rating);
        });
      });

      const avgScores = {};
      Object.entries(competencyScores).forEach(([id, scores]) => {
        avgScores[id] = Math.round((scores.reduce((a, b) => a + b, 0) / scores.length) * 10) / 10;
      });

      heatmapData.push({ employee: emp.name, scores: avgScores });
    }

    res.json({ success: true, data: { heatmap: heatmapData } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to get heatmap.' });
  }
};

exports.getRatingDistribution = async (req, res) => {
  try {
    const reviews = await Review.find({
      cycleId: req.params.cycleId,
      type: 'manager',
      status: 'submitted',
    });

    const distribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    reviews.forEach((r) => {
      const rounded = Math.round(r.overallScore);
      if (rounded >= 1 && rounded <= 5) distribution[rounded]++;
    });

    res.json({ success: true, data: { distribution } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to get distribution.' });
  }
};

exports.getGoalCompletion = async (req, res) => {
  try {
    const total = await Goal.countDocuments({ isArchived: false });
    const completed = await Goal.countDocuments({ status: 'completed', isArchived: false });
    const inProgress = await Goal.countDocuments({ status: 'in_progress', isArchived: false });
    const atRisk = await Goal.countDocuments({ status: 'at_risk', isArchived: false });

    res.json({
      success: true,
      data: { total, completed, inProgress, atRisk, rate: total ? Math.round((completed / total) * 100) : 0 },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to get goal completion.' });
  }
};
