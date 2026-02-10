const mongoose = require('mongoose');

const resourceSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  subject: {
    type: String,
    required: true,
    trim: true
  },
  type: {
    type: String,
    required: true,
    enum: ['PDF', 'Video', 'PPT', 'DOC', 'XLS', 'ZIP', 'Link', 'Image', 'Audio', 'Code', 'Other']
  },
  size: {
    type: String,
    default: 'N/A'
  },
  fileName: {
    type: String,
    trim: true
  },
  url: {
    type: String,
    trim: true
  },
  uploadedBy: {
    type: String,
    default: 'Admin'
  },
  downloads: {
    type: Number,
    default: 0
  },
  date: {
    type: String,
    default: function() {
      return new Date().toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
      });
    }
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Resource', resourceSchema);
