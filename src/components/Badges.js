import React from 'react';

const Badges = () => {
  const badges = [
    {
      icon: '🎯',
      title: '3 Assignments',
      description: 'Submitted on time this week',
      color: 'bg-green-50 border-green-200'
    },
    {
      icon: '🔥',
      title: '7 Day Streak',
      description: 'Consecutive study days',
      color: 'bg-orange-50 border-orange-200'
    },
    {
      icon: '⭐',
      title: 'Top Performer',
      description: 'In DBMS this semester',
      color: 'bg-yellow-50 border-yellow-200'
    },
    {
      icon: '🏆',
      title: 'Quiz Master',
      description: 'Scored 95%+ on last 3 quizzes',
      color: 'bg-purple-50 border-purple-200'
    }
  ];

  return (
    <div className="card">
      <div className="flex items-center mb-6">
        <div className="w-1 h-8 bg-gradient-to-b from-blue-600 to-purple-600 rounded-full mr-3"></div>
        <h3 className="text-2xl font-bold gradient-text">Badges & Milestones</h3>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {badges.map((badge, index) => (
          <div
            key={index}
            className={`${badge.color} border-2 rounded-2xl p-5 transition-all duration-300 hover:scale-105  cursor-pointer group`}
          >
            <div>
              <div className="text-5xl mb-3 transition-transform group-hover:scale-110 group-hover:rotate-12">{badge.icon}</div>
              <h4 className="font-black text-gray-900 text-base mb-2">{badge.title}</h4>
              <p className="text-sm text-gray-700 font-medium">{badge.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Badges;

