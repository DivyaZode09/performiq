const router = require('express').Router();
const review = require('../controllers/review.controller');
const auth = require('../middleware/auth.middleware');
const authorize = require('../middleware/role.middleware');

router.use(auth);

// Self-assessment
router.get('/cycles/:cycleId/self-assessment', review.getSelfAssessment);
router.post('/cycles/:cycleId/self-assessment', review.saveSelfAssessment);
router.patch('/cycles/:cycleId/self-assessment/submit', review.submitSelfAssessment);

// Nominations
router.post('/cycles/:cycleId/nominations', review.submitNominations);

// Peer reviews
router.get('/cycles/:cycleId/peer-reviews/pending', review.getPendingPeerReviews);
router.post('/cycles/:cycleId/peer-reviews', review.submitPeerReview);
router.get('/cycles/:cycleId/peer-reviews/:userId', authorize('manager', 'hr'), review.getAggregatedPeerReviews);

// Manager evaluations
router.get('/cycles/:cycleId/evaluations', authorize('manager', 'hr'), review.getTeamEvaluations);
router.get('/cycles/:cycleId/evaluations/:userId', authorize('manager', 'hr'), review.getEmployeeEvaluation);
router.post('/cycles/:cycleId/evaluations/:userId', authorize('manager', 'hr'), review.saveEvaluation);
router.patch('/cycles/:cycleId/evaluations/:userId', authorize('manager', 'hr'), review.saveEvaluation);

module.exports = router;
