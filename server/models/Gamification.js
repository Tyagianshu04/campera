const mongoose = require('mongoose');

const gamificationSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true,
    index: true
  },
  
  // Core Stats
  xp: { type: Number, default: 0 },
  level: { type: Number, default: 1 },
  title: { type: String, default: '🌱 Freshman Explorer' },
  
  // Streak System
  currentStreak: { type: Number, default: 0 },
  longestStreak: { type: Number, default: 0 },
  lastActivityDate: { type: Date, default: Date.now },
  streakFreezes: { type: Number, default: 0 },
  
  // Achievements
  badges: [{
    id: String,
    name: String,
    icon: String,
    unlockedAt: { type: Date, default: Date.now },
    rarity: { type: String, enum: ['common', 'rare', 'epic', 'legendary', 'mythical'] }
  }],
  
  // Social Stats
  referralCount: { type: Number, default: 0 },
  referralCode: { type: String, unique: true },
  referredBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  
  // Profile Customization
  theme: { type: String, default: 'midnight' },
  profileBanner: String,
  customTitle: String,
  
  // Activity Tracking
  activityLog: [{
    action: String,
    xpEarned: Number,
    timestamp: { type: Date, default: Date.now }
  }],
  
  // Rewards
  totalXpEarned: { type: Number, default: 0 },
  xpSpent: { type: Number, default: 0 },
  rewardsRedeemed: [{
    rewardId: String,
    redeemedAt: Date
  }],
  
  // Statistics
  stats: {
    assignmentsCompleted: { type: Number, default: 0 },
    resourcesDownloaded: { type: Number, default: 0 },
    resourcesUploaded: { type: Number, default: 0 },
    eventsAttended: { type: Number, default: 0 },
    studyGroupsJoined: { type: Number, default: 0 },
    wellnessCheckIns: { type: Number, default: 0 }
  }
}, {
  timestamps: true
});

// Calculate level from XP
gamificationSchema.methods.updateLevel = function() {
  // Level formula: Level = floor(sqrt(XP / 100)) + 1
  const newLevel = Math.floor(Math.sqrt(this.xp / 100)) + 1;
  
  if (newLevel > this.level) {
    const oldLevel = this.level;
    this.level = newLevel;
    this.title = this.getTitleForLevel(newLevel);
    return { 
      leveledUp: true, 
      oldLevel,
      newLevel,
      newTitle: this.title
    };
  }
  return { leveledUp: false };
};

// Get title based on level
gamificationSchema.methods.getTitleForLevel = function(level) {
  if (level <= 5) return '🌱 Freshman Explorer';
  if (level <= 10) return '🔥 Rising Star';
  if (level <= 20) return '⭐ Campus Legend';
  if (level <= 30) return '👑 Academic Titan';
  if (level <= 40) return '🚀 University Icon';
  if (level <= 50) return '💎 Hall of Famer';
  return '🏛️ Campus Deity';
};

// Add XP and check for level up
gamificationSchema.methods.addXP = function(amount, action) {
  this.xp += amount;
  this.totalXpEarned += amount;
  
  // Log activity
  this.activityLog.push({
    action,
    xpEarned: amount,
    timestamp: new Date()
  });
  
  // Keep only last 100 activities
  if (this.activityLog.length > 100) {
    this.activityLog = this.activityLog.slice(-100);
  }
  
  const levelResult = this.updateLevel();
  return { xpAdded: amount, ...levelResult };
};

// Update streak
gamificationSchema.methods.updateStreak = function() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const lastActivity = new Date(this.lastActivityDate);
  lastActivity.setHours(0, 0, 0, 0);
  
  const daysDiff = Math.floor((today - lastActivity) / (1000 * 60 * 60 * 24));
  
  if (daysDiff === 0) {
    // Same day, no change
    return { streakUpdated: false, currentStreak: this.currentStreak };
  } else if (daysDiff === 1) {
    // Next day, increment streak
    this.currentStreak += 1;
    if (this.currentStreak > this.longestStreak) {
      this.longestStreak = this.currentStreak;
    }
    
    // Give streak freeze every 7 days
    const freezeEarned = this.currentStreak % 7 === 0;
    if (freezeEarned) {
      this.streakFreezes += 1;
    }
    
    this.lastActivityDate = new Date();
    return { 
      streakUpdated: true, 
      newStreak: this.currentStreak,
      freezeEarned,
      currentStreak: this.currentStreak
    };
  } else if (daysDiff > 1) {
    // Streak broken - check if freeze available
    if (this.streakFreezes > 0 && daysDiff === 2) {
      this.streakFreezes -= 1;
      this.lastActivityDate = new Date();
      return { 
        streakUpdated: true, 
        freezeUsed: true,
        streakSaved: true,
        currentStreak: this.currentStreak
      };
    } else {
      // Streak broken
      const oldStreak = this.currentStreak;
      this.currentStreak = 1;
      this.lastActivityDate = new Date();
      return { 
        streakUpdated: true, 
        streakBroken: true,
        oldStreak,
        newStreak: 1,
        currentStreak: 1
      };
    }
  }
};

// Unlock badge
gamificationSchema.methods.unlockBadge = function(badge) {
  const existing = this.badges.find(b => b.id === badge.id);
  if (!existing) {
    this.badges.push({
      id: badge.id,
      name: badge.name,
      icon: badge.icon,
      rarity: badge.rarity || 'common',
      unlockedAt: new Date()
    });
    return { unlocked: true, badge };
  }
  return { unlocked: false };
};

// Check for automatic badge unlocks
gamificationSchema.methods.checkBadges = function() {
  const newBadges = [];
  
  // Streak badges
  if (this.currentStreak === 3 && !this.hasBadge('streak_3')) {
    newBadges.push({ id: 'streak_3', name: '3-Day Warrior', icon: '🔥', rarity: 'common' });
  }
  if (this.currentStreak === 7 && !this.hasBadge('streak_7')) {
    newBadges.push({ id: 'streak_7', name: 'Week Warrior', icon: '⚡', rarity: 'common' });
  }
  if (this.currentStreak === 30 && !this.hasBadge('streak_30')) {
    newBadges.push({ id: 'streak_30', name: 'Monthly Master', icon: '💪', rarity: 'rare' });
  }
  if (this.currentStreak === 100 && !this.hasBadge('streak_100')) {
    newBadges.push({ id: 'streak_100', name: 'Streak Legend', icon: '💎', rarity: 'legendary' });
  }
  
  // Level badges
  if (this.level === 5 && !this.hasBadge('level_5')) {
    newBadges.push({ id: 'level_5', name: 'Getting Started', icon: '🌟', rarity: 'common' });
  }
  if (this.level === 10 && !this.hasBadge('level_10')) {
    newBadges.push({ id: 'level_10', name: 'Rising Star', icon: '⭐', rarity: 'rare' });
  }
  if (this.level === 20 && !this.hasBadge('level_20')) {
    newBadges.push({ id: 'level_20', name: 'Campus Legend', icon: '👑', rarity: 'epic' });
  }
  if (this.level === 30 && !this.hasBadge('level_30')) {
    newBadges.push({ id: 'level_30', name: 'Academic Titan', icon: '🏆', rarity: 'legendary' });
  }
  if (this.level === 50 && !this.hasBadge('level_50')) {
    newBadges.push({ id: 'level_50', name: 'Hall of Famer', icon: '🏛️', rarity: 'mythical' });
  }
  
  // XP badges
  if (this.totalXpEarned >= 1000 && !this.hasBadge('xp_1k')) {
    newBadges.push({ id: 'xp_1k', name: 'XP Collector', icon: '💰', rarity: 'common' });
  }
  if (this.totalXpEarned >= 10000 && !this.hasBadge('xp_10k')) {
    newBadges.push({ id: 'xp_10k', name: 'XP Master', icon: '💸', rarity: 'epic' });
  }
  if (this.totalXpEarned >= 50000 && !this.hasBadge('xp_50k')) {
    newBadges.push({ id: 'xp_50k', name: 'XP Legend', icon: '🤑', rarity: 'legendary' });
  }
  
  // Activity badges
  if (this.stats.assignmentsCompleted >= 10 && !this.hasBadge('assignments_10')) {
    newBadges.push({ id: 'assignments_10', name: 'Task Master', icon: '📝', rarity: 'common' });
  }
  if (this.stats.assignmentsCompleted >= 50 && !this.hasBadge('assignments_50')) {
    newBadges.push({ id: 'assignments_50', name: 'Deadline Destroyer', icon: '🎯', rarity: 'rare' });
  }
  if (this.stats.assignmentsCompleted >= 100 && !this.hasBadge('assignments_100')) {
    newBadges.push({ id: 'assignments_100', name: 'Assignment Legend', icon: '⚔️', rarity: 'epic' });
  }
  
  if (this.stats.resourcesDownloaded >= 50 && !this.hasBadge('resources_50')) {
    newBadges.push({ id: 'resources_50', name: 'Knowledge Seeker', icon: '📚', rarity: 'common' });
  }
  if (this.stats.resourcesDownloaded >= 100 && !this.hasBadge('resources_100')) {
    newBadges.push({ id: 'resources_100', name: 'Resource Hunter', icon: '🔍', rarity: 'rare' });
  }
  
  if (this.stats.eventsAttended >= 10 && !this.hasBadge('events_10')) {
    newBadges.push({ id: 'events_10', name: 'Social Butterfly', icon: '🦋', rarity: 'common' });
  }
  if (this.stats.eventsAttended >= 25 && !this.hasBadge('events_25')) {
    newBadges.push({ id: 'events_25', name: 'Event Master', icon: '🎉', rarity: 'rare' });
  }
  
  if (this.stats.wellnessCheckIns >= 30 && !this.hasBadge('wellness_30')) {
    newBadges.push({ id: 'wellness_30', name: 'Wellness Warrior', icon: '🧘', rarity: 'rare' });
  }
  
  // Add new badges
  newBadges.forEach(badge => {
    this.unlockBadge(badge);
  });
  
  return newBadges;
};

// Helper to check if badge exists
gamificationSchema.methods.hasBadge = function(badgeId) {
  return this.badges.some(b => b.id === badgeId);
};

// Generate referral code
gamificationSchema.pre('save', function(next) {
  if (!this.referralCode) {
    const randomStr = Math.random().toString(36).substring(2, 8).toUpperCase();
    this.referralCode = randomStr;
  }
  next();
});

module.exports = mongoose.model('Gamification', gamificationSchema);
