import React, { useState, useEffect } from 'react';

const XPNotification = ({ xpGained, badgesUnlocked, levelUp, onClose }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // Auto-dismiss after 5 seconds
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(onClose, 300); // Wait for fade out animation
    }, 5000);

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`fixed top-24 right-4 z-50 transition-all duration-300 ${
      visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full'
    }`}>
      {/* Level Up Notification */}
      {levelUp && (
        <div className="card bg-gradient-to-br from-yellow-400 to-orange-500 text-white mb-4 shadow-2xl animate-bounce">
          <div className="flex items-center gap-4">
            <div className="text-6xl">🎉</div>
            <div>
              <div className="text-2xl font-black">LEVEL UP!</div>
              <div className="text-lg">
                Level {levelUp.newLevel} - {levelUp.newTitle}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* XP Gained Notification */}
      {xpGained && (
        <div className="card bg-gradient-to-br from-purple-500 to-pink-500 text-white mb-4 shadow-2xl">
          <div className="flex items-center gap-4">
            <div className="text-5xl">💎</div>
            <div>
              <div className="text-3xl font-black">+{xpGained} XP</div>
              <div className="text-sm opacity-90">Keep grinding!</div>
            </div>
          </div>
        </div>
      )}

      {/* Badge Unlocked Notifications */}
      {badgesUnlocked && badgesUnlocked.length > 0 && (
        <div className="space-y-2">
          {badgesUnlocked.map((badge, index) => (
            <div
              key={index}
              className={`card bg-gradient-to-br text-white shadow-2xl ${
                badge.rarity === 'mythical' ? 'from-purple-600 to-pink-600 animate-pulse' :
                badge.rarity === 'legendary' ? 'from-yellow-500 to-orange-500' :
                badge.rarity === 'epic' ? 'from-purple-500 to-indigo-500' :
                badge.rarity === 'rare' ? 'from-blue-500 to-cyan-500' :
                'from-gray-600 to-gray-700'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className="text-5xl">{badge.icon}</div>
                <div>
                  <div className="text-sm opacity-90 uppercase tracking-wider">
                    {badge.rarity} Badge Unlocked
                  </div>
                  <div className="text-xl font-black">{badge.name}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Close Button */}
      <button
        onClick={() => {
          setVisible(false);
          setTimeout(onClose, 300);
        }}
        className="absolute top-2 right-2 w-6 h-6 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white font-bold transition"
      >
        ×
      </button>
    </div>
  );
};

export default XPNotification;
