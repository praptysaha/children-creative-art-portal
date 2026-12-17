
const mongoose = require('mongoose');

const artworkSchema = new mongoose.Schema(
  {
    parent: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },

    child: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Child',
      required: true
    },

    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80
    },

    description: {
      type: String,
      trim: true,
      maxlength: 500,
      default: ''
    },

    category: {
      type: String,
      required: true,
      enum: ['Drawing', 'Painting', 'Craft', 'Digital Art', 'Other']
    },

    image: {
      type: String,
      required: true
    },

    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending'
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Artwork', artworkSchema);
