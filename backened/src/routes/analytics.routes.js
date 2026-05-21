const router = require('express').Router();
const analytics = require('../controllers/analytics.controller');
const auth = require('../middleware/auth.middleware');

router.use(auth);
router.get('/dashboard', analytics.getDashboardStats);
router.get('/employee/:userId/trends', analytics.getEmployeeTrends);
router.get('/team/heatmap', analytics.getTeamHeatmap);
router.get('/cycles/:cycleId/distribution', analytics.getRatingDistribution);
router.get('/goals/completion', analytics.getGoalCompletion);

module.exports = router;
