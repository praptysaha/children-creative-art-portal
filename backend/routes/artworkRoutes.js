
const express = require('express');
const router = express.Router();

const {
  uploadArtwork,
  getMyArtworks,
  deleteArtwork,
  getPendingArtworks,
  approveArtwork,
  rejectArtwork,
  getApprovedArtworks
} = require('../controllers/artworkController');

const {
  protect,
  adminOnly
} = require('../middleware/authMiddleware');

const upload = require('../middleware/uploadMiddleware');

// Upload Artwork (Parent)
router.post(
  '/',
  protect,
  upload.single('image'),
  uploadArtwork
);

// Get Parent's Artworks
router.get(
  '/my-artworks',
  protect,
  getMyArtworks
);

// Delete Artwork (Parent)
router.delete(
  '/:id',
  protect,
  deleteArtwork
);

// Get All Pending Artworks (Admin Only)
router.get(
  '/pending',
  protect,
  adminOnly,
  getPendingArtworks
);

// Public Approved Artwork Gallery
router.get('/approved', getApprovedArtworks);

// Approve Artwork (Admin Only)
router.patch(
  '/:id/approve',
  protect,
  adminOnly,
  approveArtwork
);

// Reject Artwork (Admin Only)
router.patch(
  '/:id/reject',
  protect,
  adminOnly,
  rejectArtwork
);

module.exports = router;
