const express = require('express');
const router = express.Router();
const Gamification = require('../models/Gamification');
const User = require('../models/User');

// Get user gamification data
router.get('/:userId', async (req, res) => {
  try {
    let gamification = await Gamification.findOne({ userId: req.params.userId });
    
    if (!gamification) {
      gamification = new Gamification({ 
        userId: req.params.userId,
        xp: 0,
        level: 1,
        currentStreak: 0
      });
      await gamification.save();
    }
    
    res.json(gamification);
  } catch (error) {
    console.error('Error fetching gamification data:', error);
    res.status(500).json({ error: 'Failed to fetch data' });
  }
});

// Add XP (called by other actions)
router.post('/:userId/xp', async (req, res) => {
  try {
    const { amount, action } = req.body;
    
    if (!amount || amount <= 0) {
      return res.status(400).json({ error: 'Invalid XP amount' });
    }
    
    let gamification = await Gamification.findOne({ userId: req.params.userId });
    if (!gamification) {
      gamification = new Gamification({ userId: req.params.userId });
    }
    
    // Update streak first
    const streakResult = gamification.updateStreak();
    
    // Add XP
    const xpResult = gamification.addXP(amount, action);
    
    // Check for badges
    const newBadges = gamification.checkBadges();
    
    await gamification.save();
    
    res.json({
      success: true,
      ...xpResult,
      ...streakResult,
      newBadges,
      currentXP: gamification.xp,
      currentLevel: gamification.level,
      currentStreak: gamification.currentStreak,
      title: gamification.title
    });
  } catch (error) {
    console.error('Error adding XP:', error);
    res.status(500).json({ error: 'Failed to add XP' });
  }
});

// Update stat (for tracking activities)
router.post('/:userId/stat', async (req, res) => {
  try {
    const { stat, increment = 1 } = req.body;
    
    let gamification = await Gamification.findOne({ userId: req.params.userId });
    if (!gamification) {
      gamification = new Gamification({ userId: req.params.userId });
    }
    
    // Update the specific stat
    if (gamification.stats[stat] !== undefined) {
      gamification.stats[stat] += increment;
    }
    
    // Check for badges after stat update
    const newBadges = gamification.checkBadges();
    
    await gamification.save();
    
    res.json({
      success: true,
      stat,
      newValue: gamification.stats[stat],
      newBadges
    });
  } catch (error) {
    console.error('Error updating stat:', error);
    res.status(500).json({ error: 'Failed to update stat' });
  }
});

// Get leaderboard
router.get('/leaderboard/global', async (req, res) => {
  try {
    const { limit = 100 } = req.query;
    
    const leaderboard = await Gamification.find()
      .sort({ xp: -1 })
      .limit(parseInt(limit))
      .populate('userId', 'name email')
      .lean();
    
    const formatted = leaderboard
      .filter(entry => entry.userId) // Filter out null users
      .map((entry, index) => ({
        rank: index + 1,
        userId: entry.userId._id,
        name: entry.userId.name || 'Anonymous',
        xp: entry.xp,
        level: entry.level,
        title: entry.title,
        streak: entry.currentStreak,
        badges: entry.badges.length
      }));
    
    res.json(formatted);
  } catch (error) {
    console.error('Error fetching leaderboard:', error);
    res.status(500).json({ error: 'Failed to fetch leaderboard' });
  }
});

// Get user rank
router.get('/:userId/rank', async (req, res) => {
  try {
    const gamification = await Gamification.findOne({ userId: req.params.userId });
    
    if (!gamification) {
      return res.json({ rank: 0, totalUsers: 0, xp: 0, level: 1 });
    }
    
    const rank = await Gamification.countDocuments({ xp: { $gt: gamification.xp } }) + 1;
    const totalUsers = await Gamification.countDocuments();
    
    res.json({
      rank,
      totalUsers,
      xp: gamification.xp,
      level: gamification.level,
      title: gamification.title,
      percentile: totalUsers > 0 ? ((totalUsers - rank + 1) / totalUsers * 100).toFixed(1) : 100
    });
  } catch (error) {
    console.error('Error fetching rank:', error);
    res.status(500).json({ error: 'Failed to fetch rank' });
  }
});

// Unlock badge manually
router.post('/:userId/badge', async (req, res) => {
  try {
    const { badgeId, name, icon, rarity } = req.body;
    
    if (!badgeId || !name || !icon) {
      return res.status(400).json({ error: 'Badge data incomplete' });
    }
    
    let gamification = await Gamification.findOne({ userId: req.params.userId });
    if (!gamification) {
      gamification = new Gamification({ userId: req.params.userId });
    }
    
    const result = gamification.unlockBadge({
      id: badgeId,
      name,
      icon,
      rarity: rarity || 'common'
    });
    
    if (result.unlocked) {
      await gamification.save();
    }
    
    res.json(result);
  } catch (error) {
    console.error('Error unlocking badge:', error);
    res.status(500).json({ error: 'Failed to unlock badge' });
  }
});

// Get recent activity
router.get('/:userId/activity', async (req, res) => {
  try {
    const gamification = await Gamification.findOne({ userId: req.params.userId });
    
    if (!gamification) {
      return res.json({ activities: [] });
    }
    
    // Get last 20 activities
    const activities = gamification.activityLog.slice(-20).reverse();
    
    res.json({ activities });
  } catch (error) {
    console.error('Error fetching activity:', error);
    res.status(500).json({ error: 'Failed to fetch activity' });
  }
});

// Apply referral code
router.post('/:userId/referral', async (req, res) => {
  try {
    const { referralCode } = req.body;
    
    if (!referralCode) {
      return res.status(400).json({ error: 'Referral code required' });
    }
    
    // Find referrer
    const referrer = await Gamification.findOne({ referralCode: referralCode.toUpperCase() });
    
    if (!referrer) {
      return res.status(404).json({ error: 'Invalid referral code' });
    }
    
    // Check if referring themselves
    if (referrer.userId.toString() === req.params.userId) {
      return res.status(400).json({ error: 'Cannot refer yourself' });
    }
    
    // Get or create user gamification
    let userGamification = await Gamification.findOne({ userId: req.params.userId });
    if (!userGamification) {
      userGamification = new Gamification({ userId: req.params.userId });
    }
    
    // Check if already referred
    if (userGamification.referredBy) {
      return res.status(400).json({ error: 'Referral code already applied' });
    }
    
    // Apply referral
    userGamification.referredBy = referrer.userId;
    userGamification.addXP(100, 'Referral Bonus');
    await userGamification.save();
    
    // Reward referrer
    referrer.referralCount += 1;
    referrer.addXP(200, 'Successful Referral');
    
    // Check for referral badges
    if (referrer.referralCount === 5 && !referrer.hasBadge('referral_5')) {
      referrer.unlockBadge({ id: 'referral_5', name: 'Recruiter', icon: '🤝', rarity: 'common' });
    }
    if (referrer.referralCount === 15 && !referrer.hasBadge('referral_15')) {
      referrer.unlockBadge({ id: 'referral_15', name: 'Ambassador', icon: '📢', rarity: 'rare' });
    }
    if (referrer.referralCount === 50 && !referrer.hasBadge('referral_50')) {
      referrer.unlockBadge({ id: 'referral_50', name: 'Influencer', icon: '⭐', rarity: 'epic' });
    }
    
    await referrer.save();
    
    res.json({
      success: true,
      message: 'Referral applied successfully!',
      bonusXP: 100,
      referrerBonus: 200
    });
  } catch (error) {
    console.error('Error applying referral:', error);
    res.status(500).json({ error: 'Failed to apply referral' });
  }
});

// Get platform stats (for homepage)
router.get('/stats/platform', async (req, res) => {
  try {
    const totalUsers = await Gamification.countDocuments();
    const totalXP = await Gamification.aggregate([
      { $group: { _id: null, total: { $sum: '$totalXpEarned' } } }
    ]);
    const totalBadges = await Gamification.aggregate([
      { $project: { badgeCount: { $size: '$badges' } } },
      { $group: { _id: null, total: { $sum: '$badgeCount' } } }
    ]);
    const totalStreaks = await Gamification.aggregate([
      { $group: { _id: null, total: { $sum: '$currentStreak' } } }
    ]);
    
    // Active users (logged in today)
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const activeToday = await Gamification.countDocuments({
      lastActivityDate: { $gte: today }
    });
    
    res.json({
      totalUsers,
      totalXP: totalXP[0]?.total || 0,
      totalBadges: totalBadges[0]?.total || 0,
      totalStreakDays: totalStreaks[0]?.total || 0,
      activeToday
    });
  } catch (error) {
    console.error('Error fetching platform stats:', error);
    res.status(500).json({ error: 'Failed to fetch platform stats' });
  }
});

module.exports = router;
