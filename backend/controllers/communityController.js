
const Community = require('../models/community');

// Create Discussion Post
exports.createPost = async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!title?.trim() || !content?.trim()) {
      return res.status(400).json({
        message: 'Please enter both title and content.'
      });
    }

    const post = await Community.create({
      parent: req.user._id,
      title: title.trim(),
      content: content.trim()
    });

    res.status(201).json({
      message: 'Discussion posted successfully! It is waiting for admin approval.',
      post
    });

  } catch (error) {
    res.status(500).json({
      message: 'Unable to create discussion post.',
      error: error.message
    });
  }
};


// Get Parent's Discussion Posts
exports.getMyPosts = async (req, res) => {
  try {
    const posts = await Community.find({
      parent: req.user._id
    }).sort({ createdAt: -1 });

    res.status(200).json(posts);

  } catch (error) {
    res.status(500).json({
      message: 'Unable to fetch discussion posts.',
      error: error.message
    });
  }
};


// Delete Discussion Post
exports.deletePost = async (req, res) => {
  try {
    const post = await Community.findOne({
      _id: req.params.id,
      parent: req.user._id
    });

    if (!post) {
      return res.status(404).json({
        message: 'Discussion post not found.'
      });
    }

    await post.deleteOne();

    res.status(200).json({
      message: 'Discussion post deleted successfully!'
    });

  } catch (error) {
    res.status(500).json({
      message: 'Unable to delete discussion post.',
      error: error.message
    });
  }
};


// Get All Admin-Approved Discussion Posts
exports.getApprovedPosts = async (req, res) => {
  try {
    const posts = await Community.find({
      status: 'approved'
    })
      .populate('parent', 'parentName')
      .sort({ createdAt: -1 });

    res.status(200).json(posts);

  } catch (error) {
    res.status(500).json({
      message: 'Unable to fetch community discussions.',
      error: error.message
    });
  }
};


// Get All Pending Discussions (Admin Only)
exports.getPendingDiscussions = async (req, res) => {
  try {
    const discussions = await Community.find({
      status: 'pending'
    })
      .populate('parent', 'parentName')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: discussions.length,
      discussions
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Unable to fetch pending discussions.',
      error: error.message
    });
  }
};

// Approve Discussion (Admin Only)
exports.approveDiscussion = async (req, res) => {
  try {
    const discussion = await Community.findByIdAndUpdate(
      req.params.id,
      { status: 'approved' },
      { new: true, runValidators: true }
    );

    if (!discussion) {
      return res.status(404).json({
        success: false,
        message: 'Discussion not found.'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Discussion approved successfully!',
      discussion
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Unable to approve discussion.',
      error: error.message
    });
  }
};

// Reject Discussion (Admin Only)
exports.rejectDiscussion = async (req, res) => {
  try {
    const discussion = await Community.findByIdAndUpdate(
      req.params.id,
      { status: 'rejected' },
      { new: true, runValidators: true }
    );

    if (!discussion) {
      return res.status(404).json({
        success: false,
        message: 'Discussion not found.'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Discussion rejected successfully!',
      discussion
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Unable to reject discussion.',
      error: error.message
    });
  }
};
