const Review = require('../models/Review.model');
const Nomination = require('../models/Nomination.model');
const User = require('../models/User.model');
const CompetencyFramework = require('../models/Competency.model');

// ───── Self-Assessment ─────

exports.getSelfAssessment = async (req, res) => {
  try {
    const review = await Review.findOne({
      cycleId: req.params.cycleId,
      revieweeId: req.user._id,
      reviewerId: req.user._id,
      type: 'self',
    });
    res.json({ success: true, data: { review } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to get self-assessment.' });
  }
};

exports.saveSelfAssessment = async (req, res) => {
  try {
    let review = await Review.findOne({
      cycleId: req.params.cycleId,
      revieweeId: req.user._id,
      type: 'self',
    });

    if (review) {
      if (review.status === 'submitted') {
        return res.status(409).json({ success: false, message: 'Already submitted.' });
      }
      Object.assign(review, req.body);
      await review.save();
    } else {
      review = await Review.create({
        cycleId: req.params.cycleId,
        revieweeId: req.user._id,
        reviewerId: req.user._id,
        type: 'self',
        status: 'draft',
        ...req.body,
      });
    }

    res.json({ success: true, data: { review } });
  } catch (error) {
    console.error('Save self-assessment error:', error);
    res.status(500).json({ success: false, message: 'Failed to save.' });
  }
};

exports.submitSelfAssessment = async (req, res) => {
  try {
    const review = await Review.findOneAndUpdate(
      { cycleId: req.params.cycleId, revieweeId: req.user._id, type: 'self' },
      { status: 'submitted', submittedAt: new Date() },
      { new: true }
    );
    if (!review) return res.status(404).json({ success: false, message: 'No draft found.' });
    res.json({ success: true, data: { review } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to submit.' });
  }
};

// ───── Nominations ─────

exports.submitNominations = async (req, res) => {
  try {
    const { nominatedPeerIds } = req.body;
    let nomination = await Nomination.findOne({
      cycleId: req.params.cycleId,
      revieweeId: req.user._id,
    });

    if (nomination) {
      nomination.nominatedPeerIds = nominatedPeerIds;
      await nomination.save();
    } else {
      nomination = await Nomination.create({
        cycleId: req.params.cycleId,
        revieweeId: req.user._id,
        nominatedPeerIds,
      });
    }

    res.status(201).json({ success: true, data: { nomination } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to submit nominations.' });
  }
};

// ───── Peer Reviews ─────

exports.getPendingPeerReviews = async (req, res) => {
  try {
    // Find nominations where current user is a nominated peer
    const nominations = await Nomination.find({
      cycleId: req.params.cycleId,
      nominatedPeerIds: req.user._id,
    }).populate('revieweeId', 'name email department jobLevel');

    // Filter out already submitted
    const pending = [];
    for (const nom of nominations) {
      const existing = await Review.findOne({
        cycleId: req.params.cycleId,
        revieweeId: nom.revieweeId._id,
        reviewerId: req.user._id,
        type: 'peer',
        status: 'submitted',
      });
      if (!existing) {
        pending.push({ reviewee: nom.revieweeId, nominationId: nom._id });
      }
    }

    res.json({ success: true, data: { pending } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to get pending reviews.' });
  }
};

exports.submitPeerReview = async (req, res) => {
  try {
    const review = await Review.create({
      cycleId: req.params.cycleId,
      revieweeId: req.body.revieweeId,
      reviewerId: req.user._id,
      type: 'peer',
      status: 'submitted',
      competencyRatings: req.body.competencyRatings,
      freeText: req.body.freeText,
      overallScore: req.body.overallScore || 0,
      submittedAt: new Date(),
    });
    res.status(201).json({ success: true, data: { review } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to submit peer review.' });
  }
};

exports.getAggregatedPeerReviews = async (req, res) => {
  try {
    const reviews = await Review.find({
      cycleId: req.params.cycleId,
      revieweeId: req.params.userId,
      type: 'peer',
      status: 'submitted',
    });

    const count = reviews.length;
    if (count === 0) {
      return res.json({ success: true, data: { aggregate: null, count: 0 } });
    }

    // Aggregate scores
    let totalScore = 0;
    reviews.forEach((r) => (totalScore += r.overallScore));
    const avgScore = totalScore / count;

    res.json({
      success: true,
      data: {
        count,
        avgScore: Math.round(avgScore * 100) / 100,
        reviews: reviews.map((r) => ({
          competencyRatings: r.competencyRatings,
          freeText: r.freeText,
          overallScore: r.overallScore,
        })),
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to get peer reviews.' });
  }
};

// ───── Manager Evaluations ─────

exports.getTeamEvaluations = async (req, res) => {
  try {
    // Find direct reports
    const directReports = await User.find({ managerId: req.user._id, isActive: true }).select('name email department jobLevel');

    const evaluations = [];
    for (const emp of directReports) {
      const selfReview = await Review.findOne({ cycleId: req.params.cycleId, revieweeId: emp._id, type: 'self' });
      const mgrReview = await Review.findOne({ cycleId: req.params.cycleId, revieweeId: emp._id, type: 'manager' });
      const peerCount = await Review.countDocuments({ cycleId: req.params.cycleId, revieweeId: emp._id, type: 'peer', status: 'submitted' });

      evaluations.push({
        employee: emp,
        selfAssessment: selfReview ? { status: selfReview.status, overallScore: selfReview.overallScore } : null,
        managerEvaluation: mgrReview ? { status: mgrReview.status, overallScore: mgrReview.overallScore } : null,
        peerReviewCount: peerCount,
      });
    }

    res.json({ success: true, data: { evaluations } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to get evaluations.' });
  }
};

exports.getEmployeeEvaluation = async (req, res) => {
  try {
    const selfReview = await Review.findOne({ cycleId: req.params.cycleId, revieweeId: req.params.userId, type: 'self' });
    const mgrReview = await Review.findOne({ cycleId: req.params.cycleId, revieweeId: req.params.userId, type: 'manager' });
    const peerReviews = await Review.find({ cycleId: req.params.cycleId, revieweeId: req.params.userId, type: 'peer', status: 'submitted' });
    const employee = await User.findById(req.params.userId).select('name email department jobLevel');

    res.json({
      success: true,
      data: { employee, selfReview, managerReview: mgrReview, peerReviews },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to get evaluation.' });
  }
};

exports.saveEvaluation = async (req, res) => {
  try {
    let review = await Review.findOne({
      cycleId: req.params.cycleId,
      revieweeId: req.params.userId,
      type: 'manager',
    });

    if (review) {
      Object.assign(review, req.body);
      await review.save();
    } else {
      review = await Review.create({
        cycleId: req.params.cycleId,
        revieweeId: req.params.userId,
        reviewerId: req.user._id,
        type: 'manager',
        ...req.body,
      });
    }

    res.json({ success: true, data: { review } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to save evaluation.' });
  }
};
