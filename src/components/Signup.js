import React, { useState, useEffect } from 'react';
import { authAPI, collegesAPI } from '../services/api';

const Signup = ({ onSignup, onSwitchToLogin }) => {
  const [role, setRole] = useState('student');
  const [colleges, setColleges] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    college: '',
    // Student specific
    branch: '',
    year: '',
    // Admin specific
    adminCode: ''
  });

  // Load colleges from database
  useEffect(() => {
    const loadColleges = async () => {
      try {
        const data = await collegesAPI.getAll();
        setColleges(data);
      } catch (err) {
        console.error('Failed to load colleges:', err);
      }
    };
    loadColleges();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    
    // Validation
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }
    
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match!');
      return;
    }
    
    // Validate admin access code (client-side check before server validation)
    if (role === 'admin' && formData.adminCode !== 'CAMPERA2025') {
      setError('Invalid Admin Access Code! Please contact the system administrator.');
      return;
    }
    
    setLoading(true);
    
    try {
      // Prepare user data
      const userData = {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: role,
        adminCode: role === 'admin' ? formData.adminCode : undefined
      };

      // Add role-specific fields
      if (role === 'student') {
        userData.college = formData.college;
        userData.branch = formData.branch;
        userData.year = formData.year;
      }

      // Call register API
      const response = await authAPI.register(userData);
      console.log('Registration successful:', response);
      
      setSuccess('Account created successfully! Redirecting to login...');
      
      // Redirect to login after 2 seconds
      setTimeout(() => {
        onSwitchToLogin();
      }, 2000);
      
    } catch (err) {
      console.error('Registration error:', err);
      const errorMessage = err.response?.data?.message || err.message || 'Registration failed. Please try again.';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-2xl">
        {/* Logo */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center space-x-3 mb-4">
            <div className="w-14 h-14 bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-600 rounded-2xl flex items-center justify-center">
              <span className="text-white font-bold text-2xl">C</span>
            </div>
            <h1 className="text-4xl font-black bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
              Campera
            </h1>
          </div>
          <p className="text-gray-700 font-semibold">Create your account to get started</p>
        </div>

        {/* Signup Card */}
        <div className="card">
          {/* Success Message */}
          {success && (
            <div className="mb-4 p-4 bg-green-50 border-2 border-green-500 rounded-xl">
              <p className="text-green-700 font-bold flex items-center">
                <span className="mr-2">✓</span>
                {success}
              </p>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="mb-4 p-4 bg-red-50 border-2 border-red-500 rounded-xl">
              <p className="text-red-700 font-bold flex items-center">
                <span className="mr-2">✗</span>
                {error}
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Role Selection */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-3">Sign up as</label>
              <div className="grid grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => setRole('student')}
                  disabled={loading}
                  className={`py-3 px-4 rounded-xl font-bold text-sm transition-all duration-300 ${
                    role === 'student'
                      ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white scale-105'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  } ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  🎓 Student
                </button>
                <button
                  type="button"
                  onClick={() => setRole('teacher')}
                  disabled={loading}
                  className={`py-3 px-4 rounded-xl font-bold text-sm transition-all duration-300 ${
                    role === 'teacher'
                      ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white scale-105'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  } ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  👨‍🏫 Teacher
                </button>
                <button
                  type="button"
                  onClick={() => setRole('admin')}
                  disabled={loading}
                  className={`py-3 px-4 rounded-xl font-bold text-sm transition-all duration-300 ${
                    role === 'admin'
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white scale-105'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  } ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  ⚙️ Admin
                </button>
              </div>
            </div>

            {/* Common Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-sm font-bold text-gray-700 mb-2">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  disabled={loading}
                  required
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition-all duration-300 outline-none font-medium disabled:bg-gray-100 disabled:cursor-not-allowed"
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-bold text-gray-700 mb-2">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={loading}
                  required
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition-all duration-300 outline-none font-medium disabled:bg-gray-100 disabled:cursor-not-allowed"
                  placeholder="Enter your email"
                />
              </div>
            </div>

            {/* Student Specific Fields */}
            {role === 'student' && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="college" className="block text-sm font-bold text-gray-700 mb-2">
                      College <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="college"
                      name="college"
                      value={formData.college}
                      onChange={handleChange}
                      disabled={loading}
                      required
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition-all duration-300 outline-none font-medium disabled:bg-gray-100 disabled:cursor-not-allowed"
                    >
                      <option value="">Select College</option>
                      {colleges.map((college) => (
                        <option key={college._id} value={college.name}>
                          {college.name}
                        </option>
                      ))}
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="branch" className="block text-sm font-bold text-gray-700 mb-2">
                      Branch <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="branch"
                      name="branch"
                      value={formData.branch}
                      onChange={handleChange}
                      disabled={loading}
                      required
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition-all duration-300 outline-none font-medium disabled:bg-gray-100 disabled:cursor-not-allowed"
                    >
                      <option value="">Select Branch</option>
                      <option value="Computer Science">Computer Science</option>
                      <option value="Information Technology">Information Technology</option>
                      <option value="Electronics">Electronics</option>
                      <option value="Mechanical">Mechanical</option>
                      <option value="Civil">Civil</option>
                      <option value="Electrical">Electrical</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="year" className="block text-sm font-bold text-gray-700 mb-2">
                      Year <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="year"
                      name="year"
                      value={formData.year}
                      onChange={handleChange}
                      disabled={loading}
                      required
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition-all duration-300 outline-none font-medium disabled:bg-gray-100 disabled:cursor-not-allowed"
                    >
                      <option value="">Select Year</option>
                      <option value="1st Year">1st Year</option>
                      <option value="2nd Year">2nd Year</option>
                      <option value="3rd Year">3rd Year</option>
                      <option value="4th Year">4th Year</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* Admin Specific Fields */}
            {role === 'admin' && (
              <div className="bg-yellow-50 border-2 border-yellow-300 rounded-2xl p-5">
                <div className="flex items-start gap-3 mb-3">
                  <span className="text-2xl">🔐</span>
                  <div>
                    <p className="text-sm font-bold text-yellow-800 mb-1">Admin Registration</p>
                    <p className="text-xs text-yellow-700">Contact your system administrator for the access code</p>
                  </div>
                </div>
                <label htmlFor="adminCode" className="block text-sm font-bold text-gray-700 mb-2">
                  Admin Access Code <span className="text-red-500">*</span>
                </label>
                <input
                  type="password"
                  id="adminCode"
                  name="adminCode"
                  value={formData.adminCode}
                  onChange={handleChange}
                  disabled={loading}
                  required
                  className="w-full px-4 py-3 rounded-xl border-2 border-yellow-300 focus:border-yellow-500 focus:ring-4 focus:ring-yellow-200 transition-all duration-300 outline-none font-medium bg-white disabled:bg-gray-100 disabled:cursor-not-allowed"
                  placeholder="Enter admin access code"
                />
              </div>
            )}

            {/* Password Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="password" className="block text-sm font-bold text-gray-700 mb-2">
                  Password <span className="text-red-500">*</span>
                </label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  disabled={loading}
                  required
                  minLength="6"
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition-all duration-300 outline-none font-medium disabled:bg-gray-100 disabled:cursor-not-allowed"
                  placeholder="Min 6 characters"
                />
              </div>

              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-bold text-gray-700 mb-2">
                  Confirm Password <span className="text-red-500">*</span>
                </label>
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  disabled={loading}
                  required
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition-all duration-300 outline-none font-medium disabled:bg-gray-100 disabled:cursor-not-allowed"
                  placeholder="Confirm your password"
                />
              </div>
            </div>

            {/* Terms & Conditions */}
            <div className="flex items-start">
              <input
                type="checkbox"
                id="terms"
                disabled={loading}
                required
                className="w-4 h-4 text-purple-600 rounded focus:ring-2 focus:ring-purple-500 mt-1 disabled:cursor-not-allowed"
              />
              <label htmlFor="terms" className="ml-2 text-sm text-gray-600 font-medium">
                I agree to the{' '}
                <a href="#terms" className="text-purple-600 hover:text-purple-700 font-bold">
                  Terms & Conditions
                </a>{' '}
                and{' '}
                <a href="#privacy" className="text-purple-600 hover:text-purple-700 font-bold">
                  Privacy Policy
                </a>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 text-white py-4 rounded-xl font-bold text-lg transition-all duration-300 hover:scale-[1.02] transform disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Creating Account...
                </span>
              ) : (
                `Create ${role.charAt(0).toUpperCase() + role.slice(1)} Account`
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-gray-500 font-semibold">OR</span>
            </div>
          </div>

          {/* Login Link */}
          <div className="text-center">
            <p className="text-gray-700 font-medium">
              Already have an account?{' '}
              <button
                onClick={onSwitchToLogin}
                disabled={loading}
                className="font-bold text-emerald-600 hover:text-emerald-700 transition-colors disabled:cursor-not-allowed"
              >
                Login Now
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
