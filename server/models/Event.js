const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  date: {
    type: String,
    required: true
  },
  time: {
    type: String,
    default: 'TBA'
  },
  location: {
    type: String,
    default: 'Campus'
  },
  description: {
    type: String,
    trim: true
  },
  organizer: {
    type: String,
    default: 'Campus Events'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Event', eventSchema);
