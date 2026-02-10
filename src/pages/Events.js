import React, { useState, useEffect } from 'react';
import { eventsAPI } from '../services/api';

const Events = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [viewMode, setViewMode] = useState('upcoming'); // 'upcoming' or 'past'

  useEffect(() => {
    const loadEvents = async () => {
      try {
        setLoading(true);
        const data = await eventsAPI.getAll();
        setEvents(data || []);
      } catch (error) {
        console.error('Failed to load events:', error);
      } finally {
        setLoading(false);
      }
    };
    loadEvents();
  }, []);

  // Get unique categories
  const categories = ['all', ...new Set(events.map(event => event.category).filter(c => c))];

  // Filter and sort events
  const now = new Date();
  const filteredEvents = events
    .filter(event => {
      const categoryMatch = selectedCategory === 'all' || event.category === selectedCategory;
      const eventDate = new Date(event.date);
      const timeMatch = viewMode === 'upcoming' ? eventDate >= now : eventDate < now;
      return categoryMatch && timeMatch;
    })
    .sort((a, b) => {
      const dateA = new Date(a.date);
      const dateB = new Date(b.date);
      return viewMode === 'upcoming' ? dateA - dateB : dateB - dateA;
    });

  // Category colors
  const categoryColors = {
    'Technical': 'from-blue-500 to-indigo-600',
    'Cultural': 'from-purple-500 to-pink-600',
    'Sports': 'from-green-500 to-emerald-600',
    'Workshop': 'from-orange-500 to-red-600',
    'Seminar': 'from-teal-500 to-cyan-600',
    'Competition': 'from-yellow-500 to-orange-600',
    'default': 'from-gray-500 to-gray-700'
  };

  const getCategoryColor = (category) => {
    return categoryColors[category] || categoryColors.default;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-b-4 border-orange-600 mb-4"></div>
          <p className="text-xl font-semibold text-gray-700">Loading events...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="card">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-3xl font-black gradient-text-orange mb-2">Campus Events</h1>
            <p className="text-gray-700 font-medium">Discover and participate in exciting campus activities</p>
          </div>
          
          <div className="flex items-center gap-3">
            <button
              onClick={() => setViewMode('upcoming')}
              className={`px-6 py-3 rounded-xl font-bold transition-all ${
                viewMode === 'upcoming'
                  ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white'
                  : 'bg-white border-2 border-gray-200 text-gray-700 hover:border-orange-300'
              }`}
            >
              Upcoming
            </button>
            <button
              onClick={() => setViewMode('past')}
              className={`px-6 py-3 rounded-xl font-bold transition-all ${
                viewMode === 'past'
                  ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white'
                  : 'bg-white border-2 border-gray-200 text-gray-700 hover:border-orange-300'
              }`}
            >
              Past
            </button>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="card">
        <label className="block text-sm font-bold text-gray-700 mb-3">Filter by Category</label>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-5 py-2 rounded-xl font-bold transition-all ${
              selectedCategory === 'all'
                ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white'
                : 'bg-white border-2 border-gray-200 text-gray-700 hover:border-orange-300'
            }`}
          >
            All Events
          </button>
          {categories.filter(c => c !== 'all').map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2 rounded-xl font-bold transition-all ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white'
                  : 'bg-white border-2 border-gray-200 text-gray-700 hover:border-orange-300'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Events Grid */}
      {filteredEvents.length === 0 ? (
        <div className="card text-center py-16">
          <div className="max-w-md mx-auto">
            <div className="w-24 h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">No Events Found</h3>
            <p className="text-gray-600 font-medium">
              {viewMode === 'upcoming' 
                ? 'There are no upcoming events at the moment. Check back later!'
                : 'No past events match your filters.'}
            </p>
          </div>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((event) => {
            const eventDate = new Date(event.date);
            const isUpcoming = eventDate >= now;
            const daysUntil = Math.ceil((eventDate - now) / (1000 * 60 * 60 * 24));

            return (
              <div
                key={event._id}
                className={`card group hover:scale-105 transition-transform duration-300 ${
                  !isUpcoming ? 'opacity-75' : ''
                }`}
              >
                {/* Category Badge */}
                <div className="flex items-center justify-between mb-4">
                  <span className={`bg-gradient-to-r ${getCategoryColor(event.category)} text-white text-xs font-bold px-4 py-2 rounded-full`}>
                    {event.category || 'Event'}
                  </span>
                  {isUpcoming && daysUntil <= 7 && (
                    <span className="bg-gradient-to-r from-red-500 to-pink-600 text-white text-xs font-bold px-3 py-1 rounded-full animate-pulse">
                      {daysUntil === 0 ? 'TODAY' : `${daysUntil}D`}
                    </span>
                  )}
                </div>

                {/* Event Title */}
                <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-orange-600 transition-colors">
                  {event.title}
                </h3>

                {/* Event Description */}
                {event.description && (
                  <p className="text-gray-700 font-medium mb-4 line-clamp-3">
                    {event.description}
                  </p>
                )}

                {/* Event Details */}
                <div className="space-y-3">
                  {/* Date & Time */}
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-orange-100 to-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900">
                        {eventDate.toLocaleDateString('en-US', { 
                          weekday: 'short',
                          month: 'short', 
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </p>
                      {event.time && (
                        <p className="text-xs font-medium text-gray-600">{event.time}</p>
                      )}
                    </div>
                  </div>

                  {/* Location */}
                  {event.venue && (
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </div>
                      <p className="text-sm font-bold text-gray-900">{event.venue}</p>
                    </div>
                  )}

                  {/* Organizer */}
                  {event.organizer && (
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-purple-100 to-pink-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                      </div>
                      <p className="text-sm font-bold text-gray-900">{event.organizer}</p>
                    </div>
                  )}
                </div>

                {/* Action Button */}
                {isUpcoming && (
                  <div className="mt-6 pt-4 border-t border-gray-200">
                    <button className="w-full bg-gradient-to-r from-orange-600 to-red-600 text-white font-bold py-3 rounded-xl hover:from-orange-700 hover:to-red-700 transition-all">
                      Register Now
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Events;
