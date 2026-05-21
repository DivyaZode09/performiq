const router = require('express').Router();
const goal = require('../controllers/goal.controller');
const auth = require('../middleware/auth.middleware');
const authorize = require('../middleware/role.middleware');

router.use(auth);
router.get('/', goal.getMyGoals);
router.post('/', goal.createGoal);
router.patch('/:id', goal.updateGoal);
router.delete('/:id', goal.archiveGoal);
router.post('/:id/checkins', goal.addCheckIn);
router.get('/team', authorize('manager', 'hr'), goal.getTeamGoals);
router.get('/company', goal.getCompanyOKRs);

module.exports = router;
