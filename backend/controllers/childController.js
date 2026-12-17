
const Child = require('../models/child');

// Create Child Profile
const createChild = async (req, res) => {
  try {
    const { nickname, ageGroup, interests, bio } = req.body;

    if (!nickname || !ageGroup) {
      return res.status(400).json({
        success: false,
        message: 'Nickname and age group are required'
      });
    }

    const child = await Child.create({
      parent: req.user._id,
      nickname,
      ageGroup,
      interests: Array.isArray(interests) ? interests : [],
      bio: bio || ''
    });

    res.status(201).json({
      success: true,
      message: 'Child profile created successfully',
      child
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to create child profile'
    });
  }
};

// Get Logged-in Parent's Children
const getMyChildren = async (req, res) => {
  try {
    const children = await Child.find({
      parent: req.user._id
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: children.length,
      children
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch child profiles'
    });
  }
};

// Update Child Profile
const updateChild = async (req, res) => {
  try {
    const { nickname, ageGroup, interests, bio } = req.body;

    const child = await Child.findOne({
      _id: req.params.id,
      parent: req.user._id
    });

    if (!child) {
      return res.status(404).json({
        success: false,
        message: 'Child profile not found'
      });
    }

    if (nickname !== undefined) child.nickname = nickname;
    if (ageGroup !== undefined) child.ageGroup = ageGroup;
    if (interests !== undefined) {
      child.interests = Array.isArray(interests) ? interests : [];
    }
    if (bio !== undefined) child.bio = bio;

    await child.save();

    res.status(200).json({
      success: true,
      message: 'Child profile updated successfully',
      child
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update child profile'
    });
  }
};

// Delete Child Profile
const deleteChild = async (req, res) => {
  try {
    const child = await Child.findOneAndDelete({
      _id: req.params.id,
      parent: req.user._id
    });

    if (!child) {
      return res.status(404).json({
        success: false,
        message: 'Child profile not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Child profile deleted successfully'
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to delete child profile'
    });
  }
};

module.exports = {
  createChild,
  getMyChildren,
  updateChild,
  deleteChild
};
