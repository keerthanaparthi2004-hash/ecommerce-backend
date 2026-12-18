const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { getRecommendations } = require('../controllers/analyticsController');
router.get('/recommendations', protect, getRecommendations);
module.exports = router;