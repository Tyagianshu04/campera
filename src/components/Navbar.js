import React from 'react';

const Navbar = ({ mobileMenuOpen, setMobileMenuOpen, currentPage, onPageChange, onLogout, userRole }) => {
  // Different menu items based on role
  const getMenuItems = () => {
    if (userRole === 'admin') {
      return [
        { name: 'Admin Panel', key: 'dashboard' },
        { name: 'Resources', key: 'resources' },
        { name: 'Clubs', key: 'clubs' },
        { name: 'Events', key: 'events' }
      ];
    }
    return [
      { name: 'Dashboard', key: 'dashboard' },
      { name: '🏆 Leaderboard', key: 'leaderboard' },
      { name: 'Assignments', key: 'assignments' },
      { name: 'Syllabus', key: 'syllabus' },
      { name: 'Events', key: 'events' },
      { name: 'Attendance', key: 'attendance' },
      { name: 'Resources', key: 'resources' },
      { name: 'Clubs', key: 'clubs' }
    ];
  };

  const menuItems = getMenuItems();

  return (
    <nav className="glass-effect border-b-2 border-purple-200/50 fixed top-0 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-xl">C</span>
            </div>
            <h1 className="text-3xl font-black bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Campera
            </h1>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-2">
            {menuItems.map((item, index) => (
              <button
                key={item.key}
                onClick={() => onPageChange(item.key)}
                className={`relative px-4 py-2 transition-all duration-300 font-semibold text-sm group ${
                  currentPage === item.key 
                    ? 'text-purple-600' 
                    : 'text-gray-700 hover:text-purple-600'
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {item.name}
                <span className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-300 ${
                  currentPage === item.key ? 'w-full' : 'w-0 group-hover:w-full'
                }`}></span>
              </button>
            ))}
            <button
              onClick={onLogout}
              className="ml-4 bg-gradient-to-r from-red-500 to-pink-500 text-white px-4 py-2 rounded-xl font-bold text-sm transition-all duration-300 hover:scale-105"
            >
              Logout
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-3 rounded-xl hover:bg-white transition-all duration-300"
          >
            <svg
              className="w-6 h-6 text-purple-600"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {mobileMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-6 border-t border-gray-200 bg-white">
            <div className="flex flex-col space-y-2">
              {menuItems.map((item) => (
                <button
                  key={item.key}
                  onClick={() => onPageChange(item.key)}
                  className={`text-left transition-all duration-300 font-semibold py-3 px-4 rounded-xl ${
                    currentPage === item.key
                      ? 'text-purple-600 bg-purple-50'
                      : 'text-gray-700 hover:text-purple-600 hover:bg-white/50'
                  }`}
                >
                  {item.name}
                </button>
              ))}
              <button
                onClick={onLogout}
                className="text-left text-red-600 hover:bg-red-50 transition-all duration-300 font-semibold py-3 px-4 rounded-xl mt-4 border-t border-gray-200"
              >
                Logout
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
