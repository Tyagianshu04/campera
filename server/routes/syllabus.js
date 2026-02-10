const express = require('express');
const router = express.Router();
const Syllabus = require('../models/Syllabus');

// Get all syllabus checkpoints
router.get('/', async (req, res) => {
  try {
    const { subject, branch, year, college } = req.query;
    
    let query = {};
    if (subject) query.subject = subject;
    if (branch) query.branch = branch;
    if (year) query.year = year;
    if (college) query.college = college;

    const syllabi = await Syllabus.find(query)
      .sort({ week: 1, targetDate: 1 })
      .populate('college', 'name');
    
    res.json(syllabi);
  } catch (error) {
    console.error('Error fetching syllabus:', error);
    res.status(500).json({ 
      error: 'Failed to fetch syllabus',
      message: error.message 
    });
  }
});

// Get syllabus by ID
router.get('/:id', async (req, res) => {
  try {
    const syllabus = await Syllabus.findById(req.params.id).populate('college', 'name');
    
    if (!syllabus) {
      return res.status(404).json({ 
        error: 'Syllabus not found',
        message: 'The requested syllabus checkpoint does not exist.' 
      });
    }
    
    res.json(syllabus);
  } catch (error) {
    console.error('Error fetching syllabus:', error);
    res.status(500).json({ 
      error: 'Failed to fetch syllabus',
      message: error.message 
    });
  }
});

// Create new syllabus checkpoint
router.post('/', async (req, res) => {
  try {
    const { subject, topic, description, targetDate, week, college, branch, year } = req.body;

    // Validate required fields
    if (!subject || !topic || !targetDate || !week) {
      return res.status(400).json({ 
        error: 'Missing required fields',
        message: 'Please provide subject, topic, targetDate, and week.' 
      });
    }

    const syllabus = new Syllabus({
      subject,
      topic,
      description,
      targetDate,
      week,
      college,
      branch,
      year,
      completed: false
    });

    await syllabus.save();
    
    const populatedSyllabus = await Syllabus.findById(syllabus._id).populate('college', 'name');
    
    res.status(201).json(populatedSyllabus);
  } catch (error) {
    console.error('Error creating syllabus:', error);
    res.status(500).json({ 
      error: 'Failed to create syllabus',
      message: error.message 
    });
  }
});

// Update syllabus checkpoint
router.put('/:id', async (req, res) => {
  try {
    const { subject, topic, description, targetDate, week, completed, college, branch, year } = req.body;

    const syllabus = await Syllabus.findByIdAndUpdate(
      req.params.id,
      {
        subject,
        topic,
        description,
        targetDate,
        week,
        completed,
        college,
        branch,
        year
      },
      { new: true, runValidators: true }
    ).populate('college', 'name');

    if (!syllabus) {
      return res.status(404).json({ 
        error: 'Syllabus not found',
        message: 'The requested syllabus checkpoint does not exist.' 
      });
    }

    res.json(syllabus);
  } catch (error) {
    console.error('Error updating syllabus:', error);
    res.status(500).json({ 
      error: 'Failed to update syllabus',
      message: error.message 
    });
  }
});

// Delete syllabus checkpoint
router.delete('/:id', async (req, res) => {
  try {
    const syllabus = await Syllabus.findByIdAndDelete(req.params.id);

    if (!syllabus) {
      return res.status(404).json({ 
        error: 'Syllabus not found',
        message: 'The requested syllabus checkpoint does not exist.' 
      });
    }

    res.json({ 
      message: 'Syllabus checkpoint deleted successfully',
      syllabus 
    });
  } catch (error) {
    console.error('Error deleting syllabus:', error);
    res.status(500).json({ 
      error: 'Failed to delete syllabus',
      message: error.message 
    });
  }
});

// Toggle completion status
router.patch('/:id/toggle', async (req, res) => {
  try {
    const syllabus = await Syllabus.findById(req.params.id);

    if (!syllabus) {
      return res.status(404).json({ 
        error: 'Syllabus not found',
        message: 'The requested syllabus checkpoint does not exist.' 
      });
    }

    syllabus.completed = !syllabus.completed;
    await syllabus.save();

    const populatedSyllabus = await Syllabus.findById(syllabus._id).populate('college', 'name');
    res.json(populatedSyllabus);
  } catch (error) {
    console.error('Error toggling syllabus:', error);
    res.status(500).json({ 
      error: 'Failed to toggle syllabus',
      message: error.message 
    });
  }
});

module.exports = router;
