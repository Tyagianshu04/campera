const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Admin code for verification
const ADMIN_CODE = 'CAMPERA2025';

// Register new user
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, role, college, branch, year, rollNumber, employeeId, adminCode } = req.body;

    // Validate admin code if role is admin
    if (role === 'admin' && adminCode !== ADMIN_CODE) {
      return res.status(400).json({ 
        error: 'Invalid admin code',
        message: 'The admin access code you entered is incorrect.' 
      });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ 
        error: 'User already exists',
        message: 'An account with this email already exists. Please login instead.' 
      });
    }

    // Create new user
    const user = new User({
      name,
      email,
      password,
      role,
      college: role === 'student' ? college : undefined,
      branch: role === 'student' ? branch : undefined,
      year: role === 'student' ? year : undefined,
      rollNumber: role === 'student' ? rollNumber : undefined,
      employeeId: role === 'teacher' ? employeeId : undefined,
      adminCode: role === 'admin' ? adminCode : undefined
    });

    await user.save();

    // Return user data (without password)
    const userResponse = {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      college: user.college,
      branch: user.branch,
      year: user.year,
      rollNumber: user.rollNumber,
      employeeId: user.employeeId
    };

    res.status(201).json({
      message: 'Registration successful!',
      user: userResponse
    });

  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ 
      error: 'Registration failed',
      message: error.message 
    });
  }
});

// Login user
router.post('/login', async (req, res) => {
  try {
    const { email, password, role } = req.body;

    // Validate input
    if (!email || !password || !role) {
      return res.status(400).json({ 
        error: 'Missing credentials',
        message: 'Please provide email, password, and role.' 
      });
    }

    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ 
        error: 'Invalid credentials',
        message: 'No account found with this email. Please sign up first.' 
      });
    }

    // Check if role matches
    if (user.role !== role) {
      return res.status(401).json({ 
        error: 'Invalid role',
        message: `This account is registered as ${user.role}, not ${role}.` 
      });
    }

    // Verify password
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({ 
        error: 'Invalid credentials',
        message: 'Incorrect password. Please try again.' 
      });
    }

    // Return user data (without password)
    const userResponse = {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      college: user.college,
      branch: user.branch,
      year: user.year,
      rollNumber: user.rollNumber,
      employeeId: user.employeeId
    };

    res.json({
      message: 'Login successful!',
      user: userResponse
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ 
      error: 'Login failed',
      message: error.message 
    });
  }
});

// Get user profile
router.get('/profile/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    
    if (!user) {
      return res.status(404).json({ 
        error: 'User not found',
        message: 'No user found with this ID.' 
      });
    }

    res.json(user);
  } catch (error) {
    console.error('Profile fetch error:', error);
    res.status(500).json({ 
      error: 'Failed to fetch profile',
      message: error.message 
    });
  }
});

// Update user profile
router.put('/profile/:id', async (req, res) => {
  try {
    const { name, college, branch, year, rollNumber, employeeId } = req.body;
    
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { name, college, branch, year, rollNumber, employeeId },
      { new: true, runValidators: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({ 
        error: 'User not found',
        message: 'No user found with this ID.' 
      });
    }

    res.json({
      message: 'Profile updated successfully!',
      user
    });
  } catch (error) {
    console.error('Profile update error:', error);
    res.status(500).json({ 
      error: 'Failed to update profile',
      message: error.message 
    });
  }
});

// Get all users (admin only)
router.get('/users', async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    console.error('Fetch users error:', error);
    res.status(500).json({ 
      error: 'Failed to fetch users',
      message: error.message 
    });
  }
});

module.exports = router;
