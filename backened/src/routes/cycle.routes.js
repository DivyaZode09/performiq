const router = require('express').Router();
const cycle = require('../controllers/cycle.controller');
const auth = require('../middleware/auth.middleware');
const authorize = require('../middleware/role.middleware');

router.use(auth);
router.get('/', cycle.getCycles);
router.post('/', authorize('hr'), cycle.createCycle);
router.get('/:id', cycle.getCycleById);
router.patch('/:id', authorize('hr'), cycle.updateCycle);
router.delete('/:id', authorize('hr'), cycle.archiveCycle);
router.get('/:id/completion', cycle.getCompletionStats);

module.exports = router;
