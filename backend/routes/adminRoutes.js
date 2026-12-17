
const express = require('express');
const router = express.Router();

const {
  getAdminDashboard
} = require('../controllers/adminController');

const {
  protect,
  adminOnly
} = require('../middleware/authMiddleware');

// Admin Dashboard Route
router.get(
  '/dashboard',
  protect,
  adminOnly,
  getAdminDashboard
);

module.exports = router;
