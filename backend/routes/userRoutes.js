
const express = require('express');
const router = express.Router();

const { protect } = require('../middleware/authMiddleware');

// Get logged-in user's profile
router.get('/profile', protect, (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Protected route accessed successfully!',
    user: {
      id: req.user._id,
      parentName: req.user.parentName,
      email: req.user.email,
      role: req.user.role
    }
  });
});

module.exports = router;
