
const User = require('../models/user');
const Child = require('../models/child');
const Artwork = require('../models/artwork');
const Community = require('../models/community');

// Get Admin Dashboard Statistics
const getAdminDashboard = async (req, res) => {
  try {
    const totalParents = await User.countDocuments({
      role: 'parent'
    });

    const totalChildren = await Child.countDocuments();

    const totalArtworks = await Artwork.countDocuments();

    const pendingArtworks = await Artwork.countDocuments({
      status: 'pending'
    });

    const pendingDiscussions = await Community.countDocuments({
      status: 'pending'
    });

    res.status(200).json({
      success: true,
      message: 'Admin dashboard data fetched successfully!',
      statistics: {
        totalParents,
        totalChildren,
        totalArtworks,
        pendingArtworks,
        pendingDiscussions
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Unable to fetch admin dashboard data.'
    });
  }
};

module.exports = {
  getAdminDashboard
};
