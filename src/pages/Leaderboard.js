import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Leaderboard = ({ currentUserId }) => {
  const [leaderboard, setLeaderboard] = useState([]);
  const [userRank, setUserRank] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('global');

  useEffect(() => {
    loadLeaderboard();
    if (currentUserId) {
      loadUserRank();
    }
  }, [filter, currentUserId]);

  const loadLeaderboard = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:5000/api/gamification/leaderboard/global', {
        params: { limit: 100 }
      });
      setLeaderboard(response.data);
    } catch (error) {
      console.error('Error loading leaderboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadUserRank = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/api/gamification/${currentUserId}/rank`);
      setUserRank(response.data);
    } catch (error) {
      console.error('Error loading user rank:', error);
    }
  };

  const getRankMedal = (rank) => {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return `#${rank}`;
  };

  const getRankColor = (rank) => {
    if (rank === 1) return 'from-yellow-400 to-yellow-600';
    if (rank === 2) return 'from-gray-300 to-gray-400';
    if (rank === 3) return 'from-orange-400 to-orange-600';
    return 'from-blue-400 to-purple-400';
  };

  if (loading) {
    return (
      <div className="card text-center py-12">
        <div className="inline-block animate-spin rounded-full h-16 w-16 border-b-4 border-purple-600 mb-4"></div>
        <p className="text-xl font-bold gradient-text">Loading leaderboard...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="card bg-gradient-to-r from-purple-600 to-pink-600 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-black mb-2">🏆 Leaderboard</h1>
            <p className="text-white/90">Compete with students across campus!</p>
          </div>
          <div className="text-6xl animate-bounce">👑</div>
        </div>
      </div>

      {/* Your Rank Card */}
      {userRank && userRank.rank > 0 && (
        <div className={`card bg-gradient-to-br ${getRankColor(userRank.rank)} text-white shadow-2xl`}>
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <div className="text-sm opacity-90 mb-1">Your Rank</div>
              <div className="text-5xl font-black mb-2">
                {getRankMedal(userRank.rank)}
              </div>
              <div className="text-lg font-bold">
                {userRank.xp.toLocaleString()} XP • Level {userRank.level}
              </div>
              <div className="text-sm mt-1 opacity-90">
                Top {userRank.percentile}% • {userRank.title}
              </div>
            </div>
            <div className="text-7xl opacity-20">🎯</div>
          </div>
          
          {userRank.rank > 3 && (
            <div className="mt-4 pt-4 border-t border-white/20">
              <div className="text-sm">
                {userRank.rank <= 10 ? (
                  <span>🔥 You're in the TOP 10! Keep it up!</span>
                ) : userRank.rank <= 50 ? (
                  <span>⚡ Just {userRank.rank - 10} spots from TOP 10!</span>
                ) : (
                  <span>💪 Keep grinding to climb the ranks!</span>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        <button
          onClick={() => setFilter('global')}
          className={`px-6 py-3 rounded-xl font-bold transition flex-shrink-0 ${
            filter === 'global'
              ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg scale-105'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          🌎 Global
        </button>
        <button
          onClick={() => setFilter('college')}
          className={`px-6 py-3 rounded-xl font-bold transition flex-shrink-0 ${
            filter === 'college'
              ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg scale-105'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          🏫 My College
        </button>
        <button
          onClick={() => setFilter('friends')}
          className={`px-6 py-3 rounded-xl font-bold transition flex-shrink-0 ${
            filter === 'friends'
              ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg scale-105'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          👥 Friends
        </button>
      </div>

      {/* Top 3 Podium */}
      {leaderboard.length >= 3 && (
        <div className="card bg-gradient-to-br from-purple-50 to-pink-50">
          <div className="text-center mb-4">
            <h2 className="text-2xl font-black gradient-text">🎊 Top 3 Champions 🎊</h2>
          </div>
          <div className="flex items-end justify-center gap-2 mb-6">
            {/* 2nd Place */}
            <div className="flex-1 text-center">
              <div className="bg-gradient-to-br from-gray-300 to-gray-400 rounded-t-2xl p-4 h-32 flex flex-col items-center justify-center shadow-xl transform hover:scale-105 transition">
                <div className="text-5xl mb-2">🥈</div>
                <div className="font-black text-lg">{leaderboard[1]?.name}</div>
                <div className="text-sm text-gray-700">{leaderboard[1]?.xp.toLocaleString()} XP</div>
                <div className="text-xs text-gray-600 mt-1">Level {leaderboard[1]?.level}</div>
              </div>
            </div>
            
            {/* 1st Place */}
            <div className="flex-1 text-center">
              <div className="bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-t-2xl p-4 h-48 flex flex-col items-center justify-center shadow-2xl transform hover:scale-105 transition border-4 border-yellow-300">
                <div className="text-6xl mb-2 animate-bounce">🥇</div>
                <div className="font-black text-xl text-white">{leaderboard[0]?.name}</div>
                <div className="text-sm text-white/90 font-bold">{leaderboard[0]?.xp.toLocaleString()} XP</div>
                <div className="text-xs text-white/80 mt-1">{leaderboard[0]?.title}</div>
                <div className="mt-2 bg-white/20 px-3 py-1 rounded-full text-xs font-bold">
                  👑 CHAMPION
                </div>
              </div>
            </div>
            
            {/* 3rd Place */}
            <div className="flex-1 text-center">
              <div className="bg-gradient-to-br from-orange-400 to-orange-600 rounded-t-2xl p-4 h-24 flex flex-col items-center justify-center shadow-xl transform hover:scale-105 transition">
                <div className="text-4xl mb-2">🥉</div>
                <div className="font-black">{leaderboard[2]?.name}</div>
                <div className="text-sm text-gray-700">{leaderboard[2]?.xp.toLocaleString()} XP</div>
                <div className="text-xs text-gray-600 mt-1">Level {leaderboard[2]?.level}</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Full Leaderboard */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-black gradient-text">Full Rankings</h2>
          <button
            onClick={loadLeaderboard}
            className="text-sm bg-purple-100 text-purple-600 px-4 py-2 rounded-lg font-bold hover:bg-purple-200 transition"
          >
            🔄 Refresh
          </button>
        </div>
        
        {leaderboard.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <div className="text-6xl mb-4">🏆</div>
            <p className="text-xl font-bold">No rankings yet!</p>
            <p className="text-sm mt-2">Be the first to claim the top spot!</p>
          </div>
        ) : (
          <div className="space-y-2">
            {leaderboard.map((entry) => (
              <div
                key={entry.userId}
                className={`flex items-center gap-4 p-4 rounded-xl transition hover:scale-102 ${
                  entry.userId === currentUserId
                    ? 'bg-gradient-to-r from-purple-100 to-pink-100 border-2 border-purple-400 shadow-lg'
                    : entry.rank <= 3
                    ? 'bg-gradient-to-r from-yellow-50 to-orange-50'
                    : entry.rank <= 10
                    ? 'bg-blue-50'
                    : 'bg-gray-50 hover:bg-gray-100'
                }`}
              >
                {/* Rank */}
                <div className="text-3xl font-black w-20 text-center">
                  {getRankMedal(entry.rank)}
                </div>
                
                {/* User Info */}
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-lg truncate">
                    {entry.name}
                    {entry.userId === currentUserId && (
                      <span className="ml-2 text-sm text-purple-600">(You)</span>
                    )}
                  </div>
                  <div className="text-sm text-gray-600 truncate">{entry.title}</div>
                </div>
                
                {/* Stats */}
                <div className="text-right">
                  <div className="font-black text-xl gradient-text">
                    {entry.xp.toLocaleString()} XP
                  </div>
                  <div className="text-sm text-gray-600">
                    Level {entry.level}
                  </div>
                </div>
                
                {/* Streak & Badges */}
                <div className="flex gap-2 items-center">
                  {entry.streak > 0 && (
                    <div className="bg-orange-100 text-orange-600 px-2 py-1 rounded-lg text-sm font-bold">
                      🔥 {entry.streak}
                    </div>
                  )}
                  {entry.badges > 0 && (
                    <div className="bg-purple-100 text-purple-600 px-2 py-1 rounded-lg text-sm font-bold">
                      🏅 {entry.badges}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Motivational Messages */}
      {userRank && (
        <div className="card bg-gradient-to-r from-blue-500 to-purple-500 text-white text-center">
          <div className="text-5xl mb-4">
            {userRank.rank === 1 ? '👑' : userRank.rank <= 3 ? '🏆' : userRank.rank <= 10 ? '⭐' : '💪'}
          </div>
          <div className="text-xl font-bold mb-2">
            {userRank.rank === 1 ? (
              "You're #1! Maintain your throne! 👑"
            ) : userRank.rank <= 3 ? (
              "Top 3! So close to #1! Keep pushing! 🔥"
            ) : userRank.rank <= 10 ? (
              `Rank ${userRank.rank}! You're crushing it! 💪`
            ) : userRank.rank <= 50 ? (
              `${10 - (userRank.rank % 10)} spots to next milestone!`
            ) : (
              "Every journey starts with a single step! 🚀"
            )}
          </div>
          <div className="text-white/90 text-sm">
            Complete assignments, maintain streaks, and earn XP to climb higher!
          </div>
        </div>
      )}

      {/* Leaderboard Info */}
      <div className="card bg-gradient-to-br from-gray-50 to-gray-100">
        <h3 className="font-bold text-gray-700 mb-3">📊 How Rankings Work</h3>
        <div className="space-y-2 text-sm text-gray-600">
          <div className="flex items-start gap-2">
            <span className="text-xl">💎</span>
            <p><strong>Earn XP</strong> by completing assignments, attending events, and staying active</p>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-xl">🔥</span>
            <p><strong>Maintain Streaks</strong> to earn bonus XP and unlock special badges</p>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-xl">🏆</span>
            <p><strong>Climb Rankings</strong> - Top students get recognition and rewards!</p>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-xl">🎁</span>
            <p><strong>Monthly Prizes</strong> for top 10 performers (Coming Soon!)</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;
