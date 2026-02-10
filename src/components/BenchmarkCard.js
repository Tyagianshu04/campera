import React from 'react';

const BenchmarkCard = ({ title, percentage, comparison, icon }) => {
  return (
    <div className="card group hover:border-purple-300">
      <div className="flex items-start justify-between mb-6">
        <div className="flex-1">
          <div className="flex items-center mb-2">
            <div className="w-1 h-6 bg-gradient-to-b from-blue-600 to-purple-600 rounded-full mr-3"></div>
            <h3 className="text-xl font-bold gradient-text">{title}</h3>
          </div>
          <p className="text-sm text-gray-600 leading-relaxed">
            You've completed <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 text-lg">{percentage}%</span> — {comparison}
          </p>
        </div>
        <div className="text-5xl animate-bounce-slow">{icon}</div>
      </div>
      
      {/* Progress Bar */}
      <div className="relative">
        <div className="progress-bar h-4 mb-2">
          <div 
            className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full transition-all duration-1000"
            style={{ width: `${percentage}%` }}
          >
          </div>
        </div>
        <span className="text-xs font-semibold text-gray-500">Class Average: 65%</span>
      </div>
      
      {/* Stats */}
      <div className="mt-6 grid grid-cols-3 gap-4">
        <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl transform transition-all duration-300 hover:scale-105">
          <p className="text-3xl font-black bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">{percentage}%</p>
          <p className="text-xs text-gray-600 font-semibold mt-1">Your Progress</p>
        </div>
        <div className="text-center p-4 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl transform transition-all duration-300 hover:scale-105">
          <p className="text-3xl font-black text-gray-400">65%</p>
          <p className="text-xs text-gray-600 font-semibold mt-1">Class Avg</p>
        </div>
        <div className="text-center p-4 bg-gradient-to-br from-green-50 to-emerald-100 rounded-2xl transform transition-all duration-300 hover:scale-105">
          <p className="text-3xl font-black bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">+{percentage - 65}%</p>
          <p className="text-xs text-gray-600 font-semibold mt-1">Ahead</p>
        </div>
      </div>
    </div>
  );
};

export default BenchmarkCard;
