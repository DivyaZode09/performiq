const router = require('express').Router();
const comp = require('../controllers/competency.controller');
const auth = require('../middleware/auth.middleware');
const authorize = require('../middleware/role.middleware');

router.use(auth);
router.get('/', comp.getFrameworks);
router.post('/', authorize('hr'), comp.createFramework);
router.patch('/:id', authorize('hr'), comp.updateFramework);
router.delete('/:id', authorize('hr'), comp.deleteFramework);

module.exports = router;
