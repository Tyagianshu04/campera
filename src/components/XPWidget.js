import React, { useState, useEffect } from 'react';
import axios from 'axios';

const XPWidget = ({ userId }) => {
  const [stats, setStats] = useState(null);
  const [showLevelUp, setShowLevelUp] = useState(false);
  const [recentXP, setRecentXP] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (userId) {
      loadStats();
      
      // Poll for updates every 30 seconds
      const interval = setInterval(loadStats, 30000);
      return () => clearInterval(interval);
    }
  }, [userId]);

  const loadStats = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/api/gamification/${userId}`);
      setStats(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error loading stats:', error);
      setLoading(false);
    }
  };

  // Calculate XP for next level
  const getXPForLevel = (level) => {
    return Math.pow(level, 2) * 100;
  };

  const xpForCurrentLevel = stats ? getXPForLevel(stats.level) : 0;
  const xpForNextLevel = stats ? getXPForLevel(stats.level + 1) : 0;
  const xpInCurrentLevel = stats ? stats.xp - xpForCurrentLevel : 0;
  const xpNeededForNext = xpForNextLevel - xpForCurrentLevel;
  const xpProgress = xpNeededForNext > 0 ? (xpInCurrentLevel / xpNeededForNext * 100) : 0;

  // Get streak color based on length
  const getStreakColor = (streak) => {
    if (streak >= 100) return 'from-purple-500 to-pink-500';
    if (streak >= 30) return 'from-yellow-500 to-orange-500';
    if (streak >= 7) return 'from-green-500 to-emerald-500';
    return 'from-blue-500 to-cyan-500';
  };

  if (loading) {
    return (
      <div className="card bg-gradient-to-br from-purple-500 to-pink-500 text-white">
        <div className="text-center py-4">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-white mb-2"></div>
          <p className="text-sm opacity-90">Loading stats...</p>
        </div>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="card">
        <p className="text-gray-500 text-center">No stats available</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Main XP Card */}
      <div className="card bg-gradient-to-br from-purple-500 to-pink-500 text-white relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"></div>
        
        {/* Floating XP animations */}
        {recentXP.map(xp => (
          <div
            key={xp.id}
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-4xl font-black pointer-events-none"
            style={{
              animation: 'float-up 2s ease-out forwards'
            }}
          >
            +{xp.amount} XP
          </div>
        ))}
        
        {/* Main Content */}
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-sm opacity-90 mb-1">Level {stats.level}</div>
              <div className="text-xl font-black leading-tight">{stats.title}</div>
            </div>
            <div className="text-5xl animate-pulse">🏆</div>
          </div>
          
          {/* XP Progress Bar */}
          <div className="mb-2">
            <div className="flex justify-between text-xs mb-1 opacity-90">
              <span>{stats.xp.toLocaleString()} XP</span>
              <span>Level {stats.level + 1}</span>
            </div>
            <div className="h-3 bg-white/20 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-yellow-300 to-yellow-500 transition-all duration-500 shadow-lg"
                style={{ width: `${Math.min(xpProgress, 100)}%` }}
              ></div>
            </div>
            <div className="text-xs text-center mt-1 opacity-80">
              {xpInCurrentLevel.toLocaleString()} / {xpNeededForNext.toLocaleString()} XP
            </div>
          </div>
        </div>
        
        {/* Level Up Animation */}
        {showLevelUp && (
          <div className="absolute inset-0 bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center z-50 animate-pulse">
            <div className="text-center">
              <div className="text-6xl mb-4 animate-bounce">🎉</div>
              <div className="text-4xl font-black">LEVEL UP!</div>
              <div className="text-2xl mt-2">Level {stats.level}</div>
              <div className="text-lg mt-1">{stats.title}</div>
            </div>
          </div>
        )}
      </div>

      {/* Streak Card */}
      <div className={`card bg-gradient-to-br ${getStreakColor(stats.currentStreak)} text-white`}>
        <div className="flex items-center gap-3">
          <div className="text-4xl">🔥</div>
          <div className="flex-1">
            <div className="font-black text-2xl">{stats.currentStreak} Days</div>
            <div className="text-sm opacity-90">
              Current Streak {stats.streakFreezes > 0 && `• 🧊 ${stats.streakFreezes} Freeze${stats.streakFreezes > 1 ? 's' : ''}`}
            </div>
          </div>
        </div>
        {stats.longestStreak > stats.currentStreak && (
          <div className="mt-2 pt-2 border-t border-white/20 text-xs opacity-80">
            Personal Best: {stats.longestStreak} days
          </div>
        )}
      </div>

      {/* Badges Preview */}
      {stats.badges && stats.badges.length > 0 && (
        <div className="card">
          <div className="flex items-center justify-between mb-3">
            <div className="font-bold text-gray-700">Recent Badges</div>
            <div className="text-sm text-gray-500">{stats.badges.length} total</div>
          </div>
          <div className="grid grid-cols-5 gap-2">
            {stats.badges.slice(-5).reverse().map((badge, index) => (
              <div 
                key={badge.id || index}
                className={`text-3xl bg-gradient-to-br rounded-xl p-2 text-center hover:scale-110 transition cursor-pointer shadow-md ${
                  badge.rarity === 'mythical' ? 'from-purple-400 to-pink-400' :
                  badge.rarity === 'legendary' ? 'from-yellow-400 to-orange-400' :
                  badge.rarity === 'epic' ? 'from-purple-400 to-indigo-400' :
                  badge.rarity === 'rare' ? 'from-blue-400 to-cyan-400' :
                  'from-gray-200 to-gray-300'
                }`}
                title={badge.name}
              >
                {badge.icon}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quick Stats */}
      <div className="card">
        <div className="text-sm font-bold text-gray-700 mb-3">Activity Stats</div>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-blue-50 rounded-lg p-2 text-center">
            <div className="text-2xl font-black text-blue-600">{stats.stats?.assignmentsCompleted || 0}</div>
            <div className="text-xs text-gray-600">Assignments</div>
          </div>
          <div className="bg-green-50 rounded-lg p-2 text-center">
            <div className="text-2xl font-black text-green-600">{stats.stats?.eventsAttended || 0}</div>
            <div className="text-xs text-gray-600">Events</div>
          </div>
          <div className="bg-purple-50 rounded-lg p-2 text-center">
            <div className="text-2xl font-black text-purple-600">{stats.stats?.resourcesDownloaded || 0}</div>
            <div className="text-xs text-gray-600">Resources</div>
          </div>
          <div className="bg-pink-50 rounded-lg p-2 text-center">
            <div className="text-2xl font-black text-pink-600">{stats.referralCount || 0}</div>
            <div className="text-xs text-gray-600">Referrals</div>
          </div>
        </div>
      </div>

      {/* Referral Code */}
      {stats.referralCode && (
        <div className="card bg-gradient-to-br from-indigo-500 to-purple-500 text-white">
          <div className="text-sm opacity-90 mb-1">Your Referral Code</div>
          <div className="flex items-center justify-between">
            <div className="font-black text-2xl tracking-wider">{stats.referralCode}</div>
            <button
              onClick={() => {
                navigator.clipboard.writeText(stats.referralCode);
                alert('Referral code copied! Share with friends to earn XP! 🎉');
              }}
              className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg text-sm font-bold transition"
            >
              Copy
            </button>
          </div>
          <div className="text-xs opacity-80 mt-2">
            Earn 200 XP for each friend who joins! 🎁
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes float-up {
          0% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 1;
          }
          100% {
            transform: translate(-50%, -200%) scale(1.5);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
};

export default XPWidget;
