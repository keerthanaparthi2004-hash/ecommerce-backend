const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/authMiddleware');
const c = require('../controllers/userProfile');
router.get('/me', protect, c.getProfile);
router.put('/me', protect, c.updateProfile);
router.get('/', protect, authorize('admin'), c.getAllUsers);
router.delete('/:id', protect, authorize('admin'), c.deleteUser);
module.exports = router;