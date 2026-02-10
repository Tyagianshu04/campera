import React from 'react';

const EventsWidget = () => {
  const events = [
    {
      title: 'Tech Hackathon 2025',
      organizer: 'Coding Club',
      date: 'Oct 14-15, 2025',
      time: '9:00 AM',
      type: 'hackathon',
      icon: '💻'
    },
    {
      title: 'Guest Lecture: AI in Healthcare',
      organizer: 'AI Society',
      date: 'Oct 11, 2025',
      time: '2:00 PM',
      type: 'lecture',
      icon: '🎤'
    },
    {
      title: 'Basketball Tournament',
      organizer: 'Sports Club',
      date: 'Oct 18, 2025',
      time: '4:00 PM',
      type: 'sports',
      icon: '🏀'
    },
    {
      title: 'Career Fair',
      organizer: 'Placement Cell',
      date: 'Oct 25, 2025',
      time: '10:00 AM',
      type: 'career',
      icon: '💼'
    }
  ];

  const getTypeColor = (type) => {
    switch (type) {
      case 'hackathon': return 'border-l-4 border-l-purple-500';
      case 'lecture': return 'border-l-4 border-l-blue-500';
      case 'sports': return 'border-l-4 border-l-orange-500';
      case 'career': return 'border-l-4 border-l-green-500';
      default: return 'border-l-4 border-l-gray-500';
    }
  };

  return (
    <div className="card sticky top-[calc(100vh-32rem)]">
      <div className="flex items-center mb-6">
        <div className="w-12 h-12 bg-gradient-to-br from-pink-600 to-purple-600 rounded-2xl flex items-center justify-center mr-3 ">
          <span className="text-2xl">🎉</span>
        </div>
        <h3 className="text-xl font-bold gradient-text">Upcoming Events</h3>
      </div>
      
      <div className="space-y-4">
        {events.map((event, index) => (
          <div
            key={index}
            className={`glass-effect rounded-2xl p-4 transition-all duration-300  hover:scale-105 cursor-pointer group ${getTypeColor(event.type)}`}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="flex items-start">
              <div className="text-4xl mr-4 transition-transform group-hover:scale-125 group-hover:rotate-12">
                {event.icon}
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-sm text-gray-900 mb-2 leading-tight group-hover:text-purple-700 transition-colors">
                  {event.title}
                </h4>
                <p className="text-xs text-purple-600 font-semibold mb-3 bg-purple-50 inline-block px-2 py-1 rounded-lg">
                  {event.organizer}
                </p>
                <div className="flex items-center justify-between text-xs mt-2">
                  <span className="text-gray-800 font-bold bg-white px-2 py-1 rounded-lg">
                    {event.date}
                  </span>
                  <span className="text-gray-700 font-semibold">{event.time}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EventsWidget;

