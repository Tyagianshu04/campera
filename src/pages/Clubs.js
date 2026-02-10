import React, { useState, useEffect } from 'react';
import { clubsAPI } from '../services/api';

const Clubs = () => {
  const [clubs, setClubs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Icon mapping based on category
  const getClubIcon = (category) => {
    const icons = {
      'Technical': '💻',
      'Cultural': '🎭',
      'Sports': '⚽',
      'Arts': '📸',
      'Business': '💼'
    };
    return icons[category] || '🏆';
  };

  // Gradient mapping based on category
  const getClubGradient = (category) => {
    const gradients = {
      'Technical': 'from-blue-500 to-cyan-500',
      'Cultural': 'from-pink-500 to-rose-500',
      'Sports': 'from-yellow-500 to-orange-500',
      'Arts': 'from-indigo-500 to-purple-500',
      'Business': 'from-cyan-500 to-blue-500'
    };
    return gradients[category] || 'from-purple-500 to-pink-500';
  };

  // Load clubs from MongoDB
  useEffect(() => {
    const loadClubs = async () => {
      try {
        setLoading(true);
        const clubsData = await clubsAPI.getAll();
        console.log('Loaded clubs from MongoDB:', clubsData);
        
        if (clubsData && Array.isArray(clubsData)) {
          setClubs(clubsData);
        } else {
          // Use demo data if MongoDB is empty
          setClubs([
            {
              _id: '1',
              name: 'Coding Club',
              description: 'Learn programming, participate in hackathons, and solve coding challenges',
              members: 450,
              category: 'Technical'
            },
            {
              _id: '2',
              name: 'AI & ML Society',
              description: 'Explore artificial intelligence and machine learning technologies',
              members: 320,
              category: 'Technical'
            },
            {
              _id: '3',
              name: 'Robotics Club',
              description: 'Build robots, participate in competitions, and learn automation',
              members: 280,
              category: 'Technical'
            },
            {
              _id: '4',
              name: 'Drama Society',
              description: 'Express yourself through theatre, acting, and stage performances',
              members: 195,
              category: 'Cultural'
            },
            {
              _id: '5',
              name: 'Music Club',
              description: 'Learn instruments, create music, and perform at events',
              members: 380,
              category: 'Cultural'
            },
            {
              _id: '6',
              name: 'Sports Club',
              description: 'Stay fit, play sports, and participate in tournaments',
              members: 520,
              category: 'Sports'
            },
            {
              _id: '7',
              name: 'Photography Club',
              description: 'Capture moments, learn photography, and showcase your work',
              members: 245,
              category: 'Arts'
            },
            {
              _id: '8',
              name: 'Entrepreneurship Cell',
              description: 'Build startups, network with founders, and learn business skills',
              members: 410,
              category: 'Business'
            }
          ]);
        }
      } catch (error) {
        console.error('Error loading clubs:', error);
        // Use demo data on error
        setClubs([
          {
            _id: '1',
            name: 'Coding Club',
            description: 'Learn programming, participate in hackathons, and solve coding challenges',
            members: 450,
            category: 'Technical'
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    loadClubs();
  }, []);

  if (loading) {
    return (
      <div className="card text-center py-12">
        <div className="inline-block animate-spin rounded-full h-16 w-16 border-b-4 border-purple-600 mb-4"></div>
        <p className="text-xl font-bold gradient-text">Loading clubs...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="card">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-black gradient-text-teal mb-2">Campus Clubs</h1>
            <p className="text-gray-700 font-semibold">Join clubs and explore your interests</p>
          </div>
          <button className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white px-6 py-3 rounded-xl font-bold transition-all duration-300 hover:scale-105">
            Create Club
          </button>
        </div>
      </div>

      {/* Clubs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {clubs.length === 0 ? (
          <div className="col-span-full card text-center py-12">
            <p className="text-gray-500 font-medium">No clubs available yet. Admin can add clubs from the Admin Panel.</p>
          </div>
        ) : (
          clubs.map((club) => (
            <div key={club._id || club.id} className="card group hover:border-purple-300">
              <div className={`w-full h-32 bg-gradient-to-r ${getClubGradient(club.category)} rounded-xl mb-4 flex items-center justify-center text-6xl transition-transform group-hover:scale-105`}>
                {getClubIcon(club.category)}
              </div>
              <div className="mb-3">
                <span className="text-xs font-bold text-purple-600 bg-purple-100 px-3 py-1 rounded-full">
                  {club.category}
                </span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors">
                {club.name}
              </h3>
              <p className="text-sm text-gray-600 font-medium mb-4 leading-relaxed">
                {club.description}
              </p>
              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <div className="text-sm font-semibold text-gray-700">
                  👥 {club.members} members
                </div>
                <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-xl font-bold text-sm transition-all duration-300 hover:scale-105">
                  Join Club
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Clubs;
