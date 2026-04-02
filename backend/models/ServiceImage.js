const mongoose = require('mongoose');

const serviceImageSchema = new mongoose.Schema({
  serviceSlug: {
    type: String,
    required: true,
    enum: ['video-editing', 'photo-editing', 'website-building', 'presentations']
  },
  subcategoryTitle: {
    type: String,
    required: true
  },
  image: {
    type: String,
    required: true
  },
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    default: ''
  },
  uploadedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('ServiceImage', serviceImageSchema);