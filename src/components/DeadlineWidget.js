import React from 'react';

const DeadlineWidget = () => {
  const deadlines = [
    {
      title: 'Data Structures Assignment',
      subject: 'DSA',
      dueDate: 'Oct 10, 2025',
      daysLeft: 3,
      priority: 'high'
    },
    {
      title: 'DBMS Mini Project',
      subject: 'DBMS',
      dueDate: 'Oct 15, 2025',
      daysLeft: 8,
      priority: 'medium'
    },
    {
      title: 'AI Lab Report',
      subject: 'AI',
      dueDate: 'Oct 12, 2025',
      daysLeft: 5,
      priority: 'high'
    },
    {
      title: 'Web Dev Portfolio',
      subject: 'Web Development',
      dueDate: 'Oct 20, 2025',
      daysLeft: 13,
      priority: 'low'
    }
  ];

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-700 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-700 border-green-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="card sticky top-24">
      <div className="flex items-center mb-6">
        <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mr-3 ">
          <span className="text-2xl">📅</span>
        </div>
        <h3 className="text-xl font-bold gradient-text">Upcoming Deadlines</h3>
      </div>
      
      <div className="space-y-3">
        {deadlines.map((deadline, index) => (
          <div
            key={index}
            className={`border-2 rounded-2xl p-4 transition-all duration-300  hover:scale-105 cursor-pointer group ${getPriorityColor(deadline.priority)}`}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="flex items-start justify-between mb-2">
              <h4 className="font-bold text-sm leading-tight flex-1">{deadline.title}</h4>
              <div className="w-2 h-2 rounded-full bg-current ml-2 mt-1 animate-pulse"></div>
            </div>
            <p className="text-xs font-semibold mb-3">{deadline.subject}</p>
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold">{deadline.dueDate}</span>
              <span className="font-black bg-white px-2 py-1 rounded-lg">{deadline.daysLeft} days</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DeadlineWidget;

