
const express = require('express');
const router = express.Router();

const {
  createPost,
  getMyPosts,
  deletePost,
  getApprovedPosts,
  getPendingDiscussions,
  approveDiscussion,
  rejectDiscussion
} = require('../controllers/communityController');

const {
  protect,
  adminOnly
} = require('../middleware/authMiddleware');

// Parent Routes
router.post('/', protect, createPost);
router.get('/my-posts', protect, getMyPosts);
router.get('/approved-posts', protect, getApprovedPosts);
router.delete('/:id', protect, deletePost);

// Admin Moderation Routes
router.get('/pending', protect, adminOnly, getPendingDiscussions);
router.patch('/:id/approve', protect, adminOnly, approveDiscussion);
router.patch('/:id/reject', protect, adminOnly, rejectDiscussion);

module.exports = router;
