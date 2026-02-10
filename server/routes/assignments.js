const express = require('express');
const router = express.Router();
const Assignment = require('../models/Assignment');

// Get all assignments
router.get('/', async (req, res) => {
  try {
    const { subject, branch, year, college, status } = req.query;
    
    let query = {};
    if (subject) query.subject = subject;
    if (branch) query.branch = branch;
    if (year) query.year = year;
    if (college) query.college = college;
    if (status) query.status = status;

    const assignments = await Assignment.find(query)
      .sort({ deadline: 1 })
      .populate('college', 'name');
    
    res.json(assignments);
  } catch (error) {
    console.error('Error fetching assignments:', error);
    res.status(500).json({ 
      error: 'Failed to fetch assignments',
      message: error.message 
    });
  }
});

// Get assignment by ID
router.get('/:id', async (req, res) => {
  try {
    const assignment = await Assignment.findById(req.params.id).populate('college', 'name');
    
    if (!assignment) {
      return res.status(404).json({ 
        error: 'Assignment not found',
        message: 'The requested assignment does not exist.' 
      });
    }
    
    res.json(assignment);
  } catch (error) {
    console.error('Error fetching assignment:', error);
    res.status(500).json({ 
      error: 'Failed to fetch assignment',
      message: error.message 
    });
  }
});

// Create new assignment
router.post('/', async (req, res) => {
  try {
    const { 
      title, 
      subject, 
      description, 
      deadline, 
      totalMarks, 
      assignedBy, 
      attachmentUrl,
      college,
      branch,
      year,
      priority 
    } = req.body;

    // Validate required fields
    if (!title || !subject || !description || !deadline || !assignedBy) {
      return res.status(400).json({ 
        error: 'Missing required fields',
        message: 'Please provide title, subject, description, deadline, and assignedBy.' 
      });
    }

    const assignment = new Assignment({
      title,
      subject,
      description,
      deadline,
      totalMarks: totalMarks || 100,
      assignedBy,
      attachmentUrl,
      college,
      branch,
      year,
      priority: priority || 'medium',
      status: 'pending'
    });

    await assignment.save();
    
    const populatedAssignment = await Assignment.findById(assignment._id).populate('college', 'name');
    
    res.status(201).json(populatedAssignment);
  } catch (error) {
    console.error('Error creating assignment:', error);
    res.status(500).json({ 
      error: 'Failed to create assignment',
      message: error.message 
    });
  }
});

// Update assignment
router.put('/:id', async (req, res) => {
  try {
    const { 
      title, 
      subject, 
      description, 
      deadline, 
      totalMarks, 
      assignedBy, 
      attachmentUrl,
      college,
      branch,
      year,
      status,
      priority 
    } = req.body;

    const assignment = await Assignment.findByIdAndUpdate(
      req.params.id,
      {
        title,
        subject,
        description,
        deadline,
        totalMarks,
        assignedBy,
        attachmentUrl,
        college,
        branch,
        year,
        status,
        priority
      },
      { new: true, runValidators: true }
    ).populate('college', 'name');

    if (!assignment) {
      return res.status(404).json({ 
        error: 'Assignment not found',
        message: 'The requested assignment does not exist.' 
      });
    }

    res.json(assignment);
  } catch (error) {
    console.error('Error updating assignment:', error);
    res.status(500).json({ 
      error: 'Failed to update assignment',
      message: error.message 
    });
  }
});

// Delete assignment
router.delete('/:id', async (req, res) => {
  try {
    const assignment = await Assignment.findByIdAndDelete(req.params.id);

    if (!assignment) {
      return res.status(404).json({ 
        error: 'Assignment not found',
        message: 'The requested assignment does not exist.' 
      });
    }

    res.json({ 
      message: 'Assignment deleted successfully',
      assignment 
    });
  } catch (error) {
    console.error('Error deleting assignment:', error);
    res.status(500).json({ 
      error: 'Failed to delete assignment',
      message: error.message 
    });
  }
});

// Update assignment status
router.patch('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;

    if (!['pending', 'submitted', 'graded'].includes(status)) {
      return res.status(400).json({ 
        error: 'Invalid status',
        message: 'Status must be pending, submitted, or graded.' 
      });
    }

    const assignment = await Assignment.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).populate('college', 'name');

    if (!assignment) {
      return res.status(404).json({ 
        error: 'Assignment not found',
        message: 'The requested assignment does not exist.' 
      });
    }

    res.json(assignment);
  } catch (error) {
    console.error('Error updating assignment status:', error);
    res.status(500).json({ 
      error: 'Failed to update assignment status',
      message: error.message 
    });
  }
});

module.exports = router;
