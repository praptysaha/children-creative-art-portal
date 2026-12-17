
const express = require('express');
const router = express.Router();

const { protect } = require('../middleware/authMiddleware');

const {
  createChild,
  getMyChildren,
  updateChild,
  deleteChild
} = require('../controllers/childController');

// Create Child Profile
router.post('/', protect, createChild);

// Get My Children
router.get('/my-children', protect, getMyChildren);

// Update Child Profile
router.put('/:id', protect, updateChild);

// Delete Child Profile
router.delete('/:id', protect, deleteChild);

module.exports = router;
