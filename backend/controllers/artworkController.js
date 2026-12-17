
const Artwork = require('../models/artwork');
const Child = require('../models/child');

// Upload Artwork
exports.uploadArtwork = async (req, res) => {
  try {
    const { childId, title, description, category } = req.body;

    if (!childId || !title || !category || !req.file) {
      return res.status(400).json({
        message: 'Please provide all required artwork details.'
      });
    }

    // Check whether the selected child belongs to this parent
    const child = await Child.findOne({
      _id: childId,
      parent: req.user._id
    });

    if (!child) {
      return res.status(404).json({
        message: 'Child profile not found.'
      });
    }

    const artwork = await Artwork.create({
      parent: req.user._id,
      child: childId,
      title: title.trim(),
      description: description || '',
      category,
      image: `/uploads/${req.file.filename}`
    });

    res.status(201).json({
      message: 'Artwork uploaded successfully! It is waiting for admin approval.',
      artwork
    });

  } catch (error) {
    res.status(500).json({
      message: 'Unable to upload artwork.',
      error: error.message
    });
  }
};


// Get Parent's Artworks
exports.getMyArtworks = async (req, res) => {
  try {
    const artworks = await Artwork.find({
      parent: req.user._id
    })
      .populate('child', 'nickname ageGroup')
      .sort({ createdAt: -1 });

    res.status(200).json(artworks);

  } catch (error) {
    res.status(500).json({
      message: 'Unable to fetch artworks.',
      error: error.message
    });
  }
};


// Delete Artwork
exports.deleteArtwork = async (req, res) => {
  try {
    const artwork = await Artwork.findOne({
      _id: req.params.id,
      parent: req.user._id
    });

    if (!artwork) {
      return res.status(404).json({
        message: 'Artwork not found.'
      });
    }

    await artwork.deleteOne();

    res.status(200).json({
      message: 'Artwork deleted successfully!'
    });

  } catch (error) {
    res.status(500).json({
      message: 'Unable to delete artwork.',
      error: error.message
    });
  }
};


 
// Get All Pending Artworks (Admin Only)
exports.getPendingArtworks = async (req, res) => {
  try {
    const artworks = await Artwork.find({
      status: 'pending'
    })
      .populate('parent', 'parentName email')
      .populate('child', 'nickname ageGroup')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: artworks.length,
      artworks
    });

  } catch (error) {
    res.status(500).json({
      message: 'Unable to fetch pending artworks.',
      error: error.message
    });
  }
};


// Approve Artwork (Admin Only)
exports.approveArtwork = async (req, res) => {
  try {
    const artwork = await Artwork.findByIdAndUpdate(
      req.params.id,
      { status: 'approved' },
      { new: true, runValidators: true }
    );

    if (!artwork) {
      return res.status(404).json({
        message: 'Artwork not found.'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Artwork approved successfully!',
      artwork
    });

  } catch (error) {
    res.status(500).json({
      message: 'Unable to approve artwork.',
      error: error.message
    });
  }
};


// Reject Artwork (Admin Only)
exports.rejectArtwork = async (req, res) => {
  try {
    const artwork = await Artwork.findByIdAndUpdate(
      req.params.id,
      { status: 'rejected' },
      { new: true, runValidators: true }
    );

    if (!artwork) {
      return res.status(404).json({
        message: 'Artwork not found.'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Artwork rejected successfully!',
      artwork
    });

  } catch (error) {
    res.status(500).json({
      message: 'Unable to reject artwork.',
      error: error.message
    });
  }
};


 // Get All Approved Artworks (Public Gallery)
exports.getApprovedArtworks = async (req, res) => {
  try {
    const artworks = await Artwork.find({
      status: 'approved'
    })
      .populate('child', 'nickname ageGroup')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: artworks.length,
      artworks
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Unable to fetch approved artworks.',
      error: error.message
    });
  }
};
