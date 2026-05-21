const router = require('express').Router();
const notif = require('../controllers/notification.controller');
const auth = require('../middleware/auth.middleware');

router.use(auth);
router.get('/', notif.getMyNotifications);
router.patch('/:id/read', notif.markAsRead);
router.patch('/read-all', notif.markAllAsRead);

module.exports = router;
