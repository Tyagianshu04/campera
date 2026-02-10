import React, { useState } from 'react';
import Navbar from './components/Navbar';
import ProfileSidebar from './components/ProfileSidebar';
import Dashboard from './components/Dashboard';
import WidgetsPanel from './components/WidgetsPanel';
import XPWidget from './components/XPWidget';
import Login from './components/Login';
import Signup from './components/Signup';
import Assignments from './pages/Assignments';
import Resources from './pages/Resources';
import Clubs from './pages/Clubs';
import AdminPanel from './pages/AdminPanel';
import Syllabus from './pages/Syllabus';
import Attendance from './pages/Attendance';
import Events from './pages/Events';
import Leaderboard from './pages/Leaderboard';

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [userRole, setUserRole] = useState(null);
  const [userData, setUserData] = useState(null);

  const handleLogin = (role, formData) => {
    setUserRole(role);
    setUserData(formData);
    setIsAuthenticated(true);
    setCurrentPage('dashboard');
  };

  const handleSignup = (role, formData) => {
    setUserRole(role);
    setUserData(formData);
    setIsAuthenticated(true);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserRole(null);
    setUserData(null);
    setCurrentPage('dashboard');
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    setMobileMenuOpen(false);
  };

  // Show login/signup if not authenticated
  if (!isAuthenticated) {
    if (showSignup) {
      return <Signup onSignup={handleSignup} onSwitchToLogin={() => setShowSignup(false)} />;
    }
    return <Login onLogin={handleLogin} onSwitchToSignup={() => setShowSignup(true)} />;
  }

  // Render different content based on current page
  const renderContent = () => {
    // Admin gets access to admin panel
    if (userRole === 'admin' && currentPage === 'dashboard') {
      return <AdminPanel />;
    }

    switch (currentPage) {
      case 'dashboard':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-3">
              <ProfileSidebar userData={userData} userRole={userRole} />
            </div>
            <div className="lg:col-span-6">
              <Dashboard />
            </div>
            <div className="lg:col-span-3 sticky top-24">
              <XPWidget userId={userData?.email || userData?._id} />
              <div className="mt-4">
                <WidgetsPanel />
              </div>
            </div>
          </div>
        );
      case 'leaderboard':
        return <Leaderboard currentUserId={userData?.email || userData?._id} />;
      case 'assignments':
        return <Assignments userId={userData?.email || userData?._id} />;
      case 'resources':
        return <Resources />;
      case 'clubs':
        return <Clubs />;
      case 'syllabus':
        return <Syllabus />;
      case 'attendance':
        return <Attendance />;
      case 'events':
        return <Events />;
      default:
        return (
          <div className="card text-center py-20">
            <h2 className="text-3xl font-bold gradient-text mb-4">{currentPage}</h2>
            <p className="text-gray-600 font-medium">This page is under construction</p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 relative">
      {/* Navigation Bar */}
      <Navbar 
        mobileMenuOpen={mobileMenuOpen} 
        setMobileMenuOpen={setMobileMenuOpen}
        currentPage={currentPage}
        onPageChange={handlePageChange}
        onLogout={handleLogout}
        userRole={userRole}
      />
      
      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mt-20 relative z-10">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;
