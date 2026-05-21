const router = require('express').Router();
const ai = require('../controllers/ai.controller');
const authMiddleware = require('../middleware/auth.middleware');

router.post('/chat', authMiddleware, ai.chat);
router.get('/suggestions', authMiddleware, ai.getSuggestions);

module.exports = router;
