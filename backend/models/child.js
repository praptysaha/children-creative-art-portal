
const mongoose = require('mongoose');

const childSchema = new mongoose.Schema(
  {
    parent: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },

    nickname: {
      type: String,
      required: true,
      trim: true
    },

    ageGroup: {
      type: String,
      required: true,
      enum: ['3-5', '6-8', '9-12', '13-16']
    },

    interests: {
      type: [String],
      default: []
    },

    bio: {
      type: String,
      maxlength: 200,
      default: ''
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Child', childSchema);
