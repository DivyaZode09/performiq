const router = require('express').Router();
const auth = require('../controllers/auth.controller');
const authMiddleware = require('../middleware/auth.middleware');
const authorize = require('../middleware/role.middleware');

router.post('/register', auth.register);
router.post('/login', auth.login);
router.post('/logout', authMiddleware, auth.logout);
router.post('/refresh-token', auth.refreshToken);
router.get('/me', authMiddleware, auth.getMe);
router.get('/users', authMiddleware, authorize('hr'), auth.getAllUsers);

module.exports = router;
