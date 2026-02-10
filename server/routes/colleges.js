const express = require('express');
const router = express.Router();
const College = require('../models/College');

// Get all colleges
router.get('/', async (req, res) => {
  try {
    const colleges = await College.find().sort({ name: 1 });
    res.json(colleges);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch colleges', message: error.message });
  }
});

// Get single college
router.get('/:id', async (req, res) => {
  try {
    const college = await College.findById(req.params.id);
    if (!college) {
      return res.status(404).json({ error: 'College not found' });
    }
    res.json(college);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch college', message: error.message });
  }
});

// Create new college
router.post('/', async (req, res) => {
  try {
    const college = new College(req.body);
    const savedCollege = await college.save();
    res.status(201).json(savedCollege);
  } catch (error) {
    res.status(400).json({ error: 'Failed to create college', message: error.message });
  }
});

// Update college
router.put('/:id', async (req, res) => {
  try {
    const college = await College.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!college) {
      return res.status(404).json({ error: 'College not found' });
    }
    res.json(college);
  } catch (error) {
    res.status(400).json({ error: 'Failed to update college', message: error.message });
  }
});

// Delete college
router.delete('/:id', async (req, res) => {
  try {
    const college = await College.findByIdAndDelete(req.params.id);
    if (!college) {
      return res.status(404).json({ error: 'College not found' });
    }
    res.json({ message: 'College deleted successfully', college });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete college', message: error.message });
  }
});

module.exports = router;
