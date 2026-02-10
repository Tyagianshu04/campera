const mongoose = require('mongoose');

const collegeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    unique: true
  },
  branches: {
    type: [String],
    default: []
  },
  years: {
    type: [String],
    default: []
  },
  students: {
    type: Number,
    default: 0,
    min: 0
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('College', collegeSchema);
