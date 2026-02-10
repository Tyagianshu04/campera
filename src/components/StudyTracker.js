import React from 'react';

const StudyTracker = () => {
  const weekData = [
    { day: 'Mon', hours: 5 },
    { day: 'Tue', hours: 7 },
    { day: 'Wed', hours: 4 },
    { day: 'Thu', hours: 6 },
    { day: 'Fri', hours: 8 },
    { day: 'Sat', hours: 6 },
    { day: 'Sun', hours: 5 },
  ];

  const maxHours = Math.max(...weekData.map(d => d.hours));

  return (
    <div className="card group">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center">
          <div className="w-1 h-8 bg-gradient-to-b from-blue-600 to-purple-600 rounded-full mr-3"></div>
          <h3 className="text-2xl font-bold gradient-text">Study Hours This Week</h3>
        </div>
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-2xl ">
          <span className="text-lg font-bold">41 hours</span>
        </div>
      </div>
      
      {/* Bar Chart */}
      <div className="flex items-end justify-between h-48 gap-3 mb-6">
        {weekData.map((data, index) => (
          <div key={index} className="flex-1 flex flex-col items-center group/bar">
            <div className="w-full bg-gradient-to-b from-gray-100 to-gray-200 rounded-t-2xl relative" style={{ height: '100%' }}>
              <div 
                className="absolute bottom-0 w-full bg-gradient-to-t from-blue-600 via-purple-600 to-pink-500 rounded-t-2xl transition-all duration-700 hover:from-blue-500 hover:via-purple-500 hover:to-pink-400 "
                style={{ height: `${(data.hours / maxHours) * 100}%` }}
              >
                <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 text-sm font-bold text-gray-900 bg-white border-2 border-purple-200 px-2 py-1 rounded-lg group-hover/bar:scale-110 transition-transform">
                  {data.hours}h
                </span>
              </div>
            </div>
            <span className="text-sm text-gray-700 mt-3 font-bold">{data.day}</span>
          </div>
        ))}
      </div>
      
      {/* Summary */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-5 rounded-2xl border border-blue-100">
          <p className="text-sm text-gray-600 font-semibold mb-1">Daily Average</p>
          <p className="text-3xl font-black gradient-text">5.9 hours</p>
        </div>
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-5 rounded-2xl border border-green-100">
          <p className="text-sm text-gray-600 font-semibold mb-1">Weekly Goal</p>
          <p className="text-3xl font-black bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">41/40 ✓</p>
        </div>
      </div>
    </div>
  );
};

export default StudyTracker;

