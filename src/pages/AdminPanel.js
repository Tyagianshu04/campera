import React, { useState, useEffect } from 'react';
import { resourcesAPI, clubsAPI, eventsAPI, collegesAPI, syllabusAPI, assignmentsAPI } from '../services/api';

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState('resources');
  const [showModal, setShowModal] = useState(null);
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(true);
  const [dbConnected, setDbConnected] = useState(false);
  
  // State for syllabus and assignments
  const [syllabus, setSyllabus] = useState([]);
  const [assignments, setAssignments] = useState([]);
  
  // State for MongoDB data
  const [colleges, setColleges] = useState([
    {
      id: 1,
      name: 'Indian Institute of Technology, Delhi',
      branches: ['Computer Science', 'Information Technology', 'Electronics', 'Mechanical', 'Civil', 'Electrical'],
      years: ['1st Year', '2nd Year', '3rd Year', '4th Year'],
      students: 450
    },
    {
      id: 2,
      name: 'National Institute of Technology, Trichy',
      branches: ['Computer Science', 'Electronics', 'Mechanical'],
      years: ['1st Year', '2nd Year', '3rd Year', '4th Year'],
      students: 320
    }
  ]);

  // State for resources
  const [resources, setResources] = useState([
    {
      id: 1,
      title: 'Data Structures & Algorithms Notes',
      subject: 'DSA',
      type: 'PDF',
      size: '12.5 MB',
      uploadedBy: 'Prof. Sharma',
      date: 'Oct 1, 2025',
      downloads: 245,
      fileName: 'dsa_notes.pdf'
    },
    {
      id: 2,
      title: 'DBMS Complete Tutorial',
      subject: 'DBMS',
      type: 'Video',
      size: '450 MB',
      uploadedBy: 'Prof. Kumar',
      date: 'Sep 28, 2025',
      downloads: 189,
      fileName: 'dbms_tutorial.mp4'
    },
    {
      id: 3,
      title: 'Machine Learning Handbook',
      subject: 'AI',
      type: 'PDF',
      size: '25.8 MB',
      uploadedBy: 'Admin',
      date: 'Oct 5, 2025',
      downloads: 156,
      fileName: 'ml_handbook.pdf'
    },
    {
      id: 4,
      title: 'React JS Complete Guide',
      subject: 'Web Development',
      type: 'Link',
      uploadedBy: 'Admin',
      date: 'Oct 4, 2025',
      downloads: 98,
      url: 'https://reactjs.org'
    },
    {
      id: 5,
      title: 'Operating Systems Lectures',
      subject: 'OS',
      type: 'Video',
      size: '680 MB',
      uploadedBy: 'Prof. Verma',
      date: 'Sep 20, 2025',
      downloads: 267,
      fileName: 'os_lectures.mp4'
    }
  ]);

  // State for events
  const [events, setEvents] = useState([
    {
      id: 1,
      title: 'Tech Hackathon 2025',
      organizer: 'Coding Club',
      date: 'Oct 14-15, 2025',
      time: '9:00 AM',
      type: 'hackathon',
      description: 'Join us for 24 hours of coding!'
    },
    {
      id: 2,
      title: 'Guest Lecture: AI in Healthcare',
      organizer: 'AI Society',
      date: 'Oct 11, 2025',
      time: '2:00 PM',
      type: 'lecture',
      description: 'Learn about AI applications in healthcare'
    }
  ]);

  // State for clubs
  const [clubs, setClubs] = useState([
    {
      id: 1,
      name: 'Coding Club',
      description: 'Learn programming, participate in hackathons, and solve coding challenges',
      members: 450,
      category: 'Technical'
    },
    {
      id: 2,
      name: 'AI & ML Society',
      description: 'Explore artificial intelligence and machine learning technologies',
      members: 320,
      category: 'Technical'
    },
    {
      id: 3,
      name: 'Robotics Club',
      description: 'Build robots, participate in competitions, and learn automation',
      members: 280,
      category: 'Technical'
    },
    {
      id: 4,
      name: 'Drama Society',
      description: 'Express yourself through theatre, acting, and stage performances',
      members: 195,
      category: 'Cultural'
    },
    {
      id: 5,
      name: 'Music Club',
      description: 'Learn instruments, create music, and perform at events',
      members: 380,
      category: 'Cultural'
    },
    {
      id: 6,
      name: 'Sports Club',
      description: 'Stay fit, play sports, and participate in tournaments',
      members: 520,
      category: 'Sports'
    }
  ]);

  // Load all data from MongoDB on component mount
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        
        // Fetch all data in parallel
        const [resourcesRes, clubsRes, eventsRes, collegesRes, syllabusRes, assignmentsRes] = await Promise.all([
          resourcesAPI.getAll(),
          clubsAPI.getAll(),
          eventsAPI.getAll(),
          collegesAPI.getAll(),
          syllabusAPI.getAll(),
          assignmentsAPI.getAll()
        ]);

        console.log('📦 MongoDB Response:', {
          resources: resourcesRes,
          clubs: clubsRes,
          events: eventsRes,
          colleges: collegesRes,
          syllabus: syllabusRes,
          assignments: assignmentsRes
        });

        // Only replace state if MongoDB has data, otherwise keep demo data
        if (resourcesRes && Array.isArray(resourcesRes) && resourcesRes.length > 0) {
          setResources(resourcesRes);
        }
        if (clubsRes && Array.isArray(clubsRes) && clubsRes.length > 0) {
          setClubs(clubsRes);
        }
        if (eventsRes && Array.isArray(eventsRes) && eventsRes.length > 0) {
          setEvents(eventsRes);
        }
        if (collegesRes && Array.isArray(collegesRes) && collegesRes.length > 0) {
          setColleges(collegesRes);
        }
        if (syllabusRes && Array.isArray(syllabusRes)) {
          setSyllabus(syllabusRes);
        }
        if (assignmentsRes && Array.isArray(assignmentsRes)) {
          setAssignments(assignmentsRes);
        }
        
        setDbConnected(true);
        console.log('✅ Successfully loaded data from MongoDB (or using demo data if empty)');
      } catch (error) {
        console.error('❌ Error loading data from MongoDB:', error);
        setDbConnected(false);
        // Don't show alert, just continue with demo data
        console.warn('⚠️ Using demo data. Please make sure the backend server is running to save changes.');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleAddResource = async (e) => {
    e.preventDefault();
    
    // Validate required fields
    if (!formData.title || !formData.subject || !formData.type) {
      alert('Please fill in all required fields!');
      return;
    }

    try {
      const newResource = {
        title: formData.title,
        subject: formData.subject,
        type: formData.type,
        size: formData.size || 'N/A',
        fileName: formData.fileName || formData.title,
        url: formData.url || '',
        uploadedBy: 'Admin',
        downloads: 0
      };
      
      const response = await resourcesAPI.create(newResource);
      setResources([response, ...resources]);
      
      setShowModal(null);
      setFormData({});
      alert(`✅ Resource "${response.title}" uploaded successfully to MongoDB!`);
    } catch (error) {
      console.error('Error adding resource:', error);
      alert('❌ Failed to add resource. Please try again.');
    }
  };

  const handleEditEvent = async (e) => {
    e.preventDefault();
    
    try {
      const updatedEvent = {
        title: formData.title,
        date: formData.date,
        time: formData.time,
        location: formData.location,
        description: formData.description,
        organizer: formData.organizer
      };
      
      const response = await eventsAPI.update(formData._id, updatedEvent);
      setEvents(events.map(event => event._id === formData._id ? response : event));
      
      setShowModal(null);
      setFormData({});
      alert('✅ Event updated successfully in MongoDB!');
    } catch (error) {
      console.error('Error updating event:', error);
      alert('❌ Failed to update event. Please try again.');
    }
  };

  const handleEditClub = async (e) => {
    e.preventDefault();
    
    try {
      const updatedClub = {
        name: formData.name,
        description: formData.description,
        category: formData.category,
        members: parseInt(formData.members) || 0
      };
      
      const response = await clubsAPI.update(formData._id, updatedClub);
      setClubs(clubs.map(club => club._id === formData._id ? response : club));
      
      setShowModal(null);
      setFormData({});
      alert('✅ Club updated successfully in MongoDB!');
    } catch (error) {
      console.error('Error updating club:', error);
      alert('❌ Failed to update club. Please try again.');
    }
  };

  const handleDeleteResource = async (id) => {
    const resourceToDelete = resources.find(r => r._id === id);
    if (window.confirm(`Are you sure you want to delete "${resourceToDelete?.title}"? This action cannot be undone.`)) {
      try {
        await resourcesAPI.delete(id);
        setResources(resources.filter(r => r._id !== id));
        alert('✅ Resource deleted successfully from MongoDB!');
      } catch (error) {
        console.error('Error deleting resource:', error);
        alert('❌ Failed to delete resource. Please try again.');
      }
    }
  };

  const handleDeleteEvent = async (id) => {
    const eventToDelete = events.find(e => e._id === id);
    if (window.confirm(`Are you sure you want to delete "${eventToDelete?.title}"?`)) {
      try {
        await eventsAPI.delete(id);
        setEvents(events.filter(e => e._id !== id));
        alert('✅ Event deleted successfully from MongoDB!');
      } catch (error) {
        console.error('Error deleting event:', error);
        alert('❌ Failed to delete event. Please try again.');
      }
    }
  };

  const handleDeleteClub = async (id) => {
    const clubToDelete = clubs.find(c => c._id === id);
    if (window.confirm(`Are you sure you want to delete "${clubToDelete?.name}"? All members will be removed.`)) {
      try {
        await clubsAPI.delete(id);
        setClubs(clubs.filter(c => c._id !== id));
        alert('✅ Club deleted successfully from MongoDB!');
      } catch (error) {
        console.error('Error deleting club:', error);
        alert('❌ Failed to delete club. Please try again.');
      }
    }
  };

  const handleAddClub = async (e) => {
    e.preventDefault();
    
    // Validate required fields
    if (!formData.name || !formData.description || !formData.category) {
      alert('Please fill in all required fields!');
      return;
    }

    try {
      const newClub = {
        name: formData.name,
        description: formData.description,
        category: formData.category,
        members: parseInt(formData.members) || 0
      };
      
      const response = await clubsAPI.create(newClub);
      setClubs([response, ...clubs]);
      
      setShowModal(null);
      setFormData({});
      alert(`✅ Club "${response.name}" added successfully to MongoDB!`);
    } catch (error) {
      console.error('Error adding club:', error);
      alert('❌ Failed to add club. Please try again.');
    }
  };

  const handleAddCollege = async (e) => {
    e.preventDefault();
    
    try {
      const newCollege = {
        name: formData.collegeName,
        branches: formData.branches ? formData.branches.split(',').map(b => b.trim()) : [],
        years: formData.years ? formData.years.split(',').map(y => y.trim()) : [],
        students: 0
      };
      
      const response = await collegesAPI.create(newCollege);
      setColleges([...colleges, response]);
      
      setShowModal(null);
      setFormData({});
      alert(`✅ College "${response.name}" added successfully to MongoDB!`);
    } catch (error) {
      console.error('Error adding college:', error);
      alert('❌ Failed to add college. Please try again.');
    }
  };

  const handleEditCollege = async (e) => {
    e.preventDefault();
    
    try {
      const updatedCollege = {
        name: formData.collegeName,
        branches: formData.branches ? formData.branches.split(',').map(b => b.trim()) : [],
        years: formData.years ? formData.years.split(',').map(y => y.trim()) : []
      };
      
      const response = await collegesAPI.update(formData._id, updatedCollege);
      setColleges(colleges.map(college => college._id === formData._id ? response : college));
      
      setShowModal(null);
      setFormData({});
      alert('✅ College updated successfully in MongoDB!');
    } catch (error) {
      console.error('Error updating college:', error);
      alert('❌ Failed to update college. Please try again.');
    }
  };

  const handleDeleteCollege = async (id) => {
    const collegeToDelete = colleges.find(c => c._id === id);
    if (window.confirm(`Are you sure you want to delete "${collegeToDelete?.name}"? All associated data will be removed.`)) {
      try {
        await collegesAPI.delete(id);
        setColleges(colleges.filter(c => c._id !== id));
        alert('✅ College deleted successfully from MongoDB!');
      } catch (error) {
        console.error('Error deleting college:', error);
        alert('❌ Failed to delete college. Please try again.');
      }
    }
  };

  const openEditModal = (type, item) => {
    if (type === 'editCollege') {
      setFormData({
        ...item,
        collegeName: item.name,
        branches: item.branches.join(', '),
        years: item.years.join(', ')
      });
    } else {
      setFormData(item);
    }
    setShowModal(type);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="card">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-3xl font-black gradient-text-orange mb-2">Admin Dashboard</h1>
            <p className="text-gray-700 font-semibold">Manage resources, events, and clubs</p>
          </div>
          <div className="flex items-center gap-4">
            <div className={`${dbConnected ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'} border-2 px-4 py-2 rounded-xl`}>
              <p className={`text-xs font-semibold ${dbConnected ? 'text-green-700' : 'text-red-700'}`}>
                💾 MongoDB Status
              </p>
              <p className={`text-sm font-black ${dbConnected ? 'text-green-800' : 'text-red-800'}`}>
                {dbConnected ? 'Connected' : 'Disconnected'}
              </p>
            </div>
            <div className="bg-gradient-to-r from-orange-600 to-red-600 text-white px-6 py-3 rounded-2xl">
              <div className="text-sm font-semibold">Administrator</div>
              <div className="text-2xl font-black">⚙️</div>
            </div>
          </div>
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="card text-center py-12">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-b-4 border-purple-600 mb-4"></div>
          <p className="text-xl font-bold gradient-text">Loading data from MongoDB...</p>
          <p className="text-gray-600 mt-2">Please wait while we connect to the database</p>
        </div>
      )}

      {/* Tabs */}
      {!loading && (
        <div>
          <div className="card">
            <div className="flex space-x-2 overflow-x-auto pb-2">
              <button
                onClick={() => setActiveTab('colleges')}
                className={`px-6 py-3 rounded-xl font-bold text-sm transition-all duration-300 whitespace-nowrap ${
                  activeTab === 'colleges'
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                🏛️ Colleges ({colleges.length})
              </button>
              <button
                onClick={() => setActiveTab('resources')}
                className={`px-6 py-3 rounded-xl font-bold text-sm transition-all duration-300 whitespace-nowrap ${
                  activeTab === 'resources'
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                📚 Resources ({resources.length})
              </button>
              <button
                onClick={() => setActiveTab('events')}
                className={`px-6 py-3 rounded-xl font-bold text-sm transition-all duration-300 whitespace-nowrap ${
                  activeTab === 'events'
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                🎉 Events ({events.length})
              </button>
              <button
                onClick={() => setActiveTab('clubs')}
                className={`px-6 py-3 rounded-xl font-bold text-sm transition-all duration-300 whitespace-nowrap ${
                  activeTab === 'clubs'
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                🏆 Clubs ({clubs.length})
              </button>
              <button
                onClick={() => setActiveTab('syllabus')}
                className={`px-6 py-3 rounded-xl font-bold text-sm transition-all duration-300 whitespace-nowrap ${
                  activeTab === 'syllabus'
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                📖 Syllabus ({syllabus.length})
              </button>
              <button
                onClick={() => setActiveTab('assignments')}
                className={`px-6 py-3 rounded-xl font-bold text-sm transition-all duration-300 whitespace-nowrap ${
                  activeTab === 'assignments'
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                📝 Assignments ({assignments.length})
              </button>
            </div>
          </div>

      {/* Colleges Management */}
      {activeTab === 'colleges' && (
        <div className="space-y-4">
          <button
            onClick={() => {
              setFormData({});
              setShowModal('addCollege');
            }}
            className="btn-primary w-full md:w-auto"
          >
            ➕ Add New College
          </button>

          <div className="grid grid-cols-1 gap-6">
            {colleges.map((college) => (
              <div key={college.id} className="card group">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold gradient-text mb-3">{college.name}</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <p className="text-sm font-bold text-gray-700 mb-2">Available Branches:</p>
                        <div className="flex flex-wrap gap-2">
                          {college.branches.map((branch, idx) => (
                            <span key={idx} className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold">
                              {branch}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-700 mb-2">Available Years:</p>
                        <div className="flex flex-wrap gap-2">
                          {college.years.map((year, idx) => (
                            <span key={idx} className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">
                              {year}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">👥 {college.students} registered students</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 pt-4 border-t border-gray-200">
                  <button
                    onClick={() => openEditModal('editCollege', college)}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-xl font-bold text-sm transition-all duration-300 hover:scale-105"
                  >
                    ✏️ Edit College
                  </button>
                  <button
                    onClick={() => handleDeleteCollege(college.id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl font-bold text-sm transition-all duration-300 hover:scale-105"
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Resources Management */}
      {activeTab === 'resources' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => {
                setFormData({});
                setShowModal('addResource');
              }}
              className="btn-primary"
            >
              ➕ Upload New Resource
            </button>
            <div className="text-sm font-semibold text-gray-600">
              Total: {resources.length} resources
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 max-h-[600px] overflow-y-auto pr-2">
            {resources.length === 0 ? (
              <div className="card text-center py-12">
                <p className="text-gray-500 font-medium">No resources uploaded yet. Click "Upload New Resource" to add one.</p>
              </div>
            ) : (
              resources.map((resource) => (
                <div key={resource.id} className="card group hover:border-blue-300">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{resource.title}</h3>
                      <div className="flex items-center gap-3 text-sm text-gray-600 mb-2 flex-wrap">
                        <span className="font-semibold bg-purple-100 text-purple-700 px-3 py-1 rounded-full">{resource.subject}</span>
                        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-bold">{resource.type}</span>
                        {resource.size && <span className="font-medium">📦 {resource.size}</span>}
                        <span className="font-medium">📥 {resource.downloads} downloads</span>
                      </div>
                      {resource.fileName && (
                        <p className="text-sm text-gray-600 mb-1">📄 {resource.fileName}</p>
                      )}
                      {resource.url && (
                        <p className="text-sm text-blue-600 mb-1">🔗 {resource.url}</p>
                      )}
                      <p className="text-sm text-gray-500">Uploaded by {resource.uploadedBy} on {resource.date}</p>
                    </div>
                    <div className="flex items-center gap-2 ml-4">
                      <button
                        onClick={() => handleDeleteResource(resource.id)}
                        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl font-bold text-sm transition-all duration-300 hover:scale-105 whitespace-nowrap"
                      >
                        🗑️ Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Events Management */}
      {activeTab === 'events' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4">
            {events.map((event) => (
              <div key={event.id} className="card group">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h3>
                    <p className="text-sm text-purple-600 font-semibold mb-2">{event.organizer}</p>
                    <p className="text-sm text-gray-600 mb-2">{event.description}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-700">
                      <span>📅 {event.date}</span>
                      <span>🕐 {event.time}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => openEditModal('editEvent', event)}
                      className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-xl font-bold text-sm transition-all duration-300 hover:scale-105"
                    >
                      ✏️ Edit
                    </button>
                    <button
                      onClick={() => handleDeleteEvent(event.id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl font-bold text-sm transition-all duration-300 hover:scale-105"
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Clubs Management */}
      {activeTab === 'clubs' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => {
                setFormData({});
                setShowModal('addClub');
              }}
              className="btn-primary"
            >
              ➕ Add New Club
            </button>
            <div className="text-sm font-semibold text-gray-600">
              Total: {clubs.length} clubs
            </div>
          </div>

          <div className="max-h-[600px] overflow-y-auto pr-2">
            {clubs.length === 0 ? (
              <div className="card text-center py-12">
                <p className="text-gray-500 font-medium">No clubs created yet. Click "Add New Club" to create one.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {clubs.map((club) => (
                  <div key={club.id} className="card group hover:border-purple-300 h-full flex flex-col">
                    <div className="mb-3">
                      <span className="text-xs font-bold text-purple-600 bg-purple-100 px-3 py-1 rounded-full">
                        {club.category}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{club.name}</h3>
                    <p className="text-sm text-gray-600 font-medium mb-4 flex-grow leading-relaxed">{club.description}</p>
                    <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                      <div className="text-sm font-semibold text-gray-700">
                        👥 {club.members} members
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => openEditModal('editClub', club)}
                          className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-2 rounded-xl font-bold text-xs transition-all duration-300 hover:scale-105"
                          title="Edit Club"
                        >
                          ✏️
                        </button>
                        <button
                          onClick={() => handleDeleteClub(club.id)}
                          className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-xl font-bold text-xs transition-all duration-300 hover:scale-105"
                          title="Delete Club"
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Syllabus Management */}
      {activeTab === 'syllabus' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => {
                setFormData({});
                setShowModal('addSyllabus');
              }}
              className="btn-primary"
            >
              ➕ Add Syllabus Checkpoint
            </button>
            <div className="text-sm font-semibold text-gray-600">
              Total: {syllabus.length} checkpoints
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 max-h-[600px] overflow-y-auto pr-2">
            {syllabus.length === 0 ? (
              <div className="card text-center py-12">
                <p className="text-gray-500 font-medium">No syllabus checkpoints yet. Click "Add Syllabus Checkpoint" to create one.</p>
              </div>
            ) : (
              syllabus.map((item) => (
                <div key={item._id} className="card group hover:border-blue-300">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-bold">
                          Week {item.week}
                        </span>
                        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold">
                          {item.subject}
                        </span>
                        {item.completed && (
                          <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">
                            ✓ Completed
                          </span>
                        )}
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2">{item.topic}</h3>
                      <p className="text-sm text-gray-600 mb-2">{item.description}</p>
                      <p className="text-xs text-gray-500">
                        Target Date: {new Date(item.targetDate).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 ml-4">
                      <button
                        onClick={async () => {
                          try {
                            const updated = await syllabusAPI.toggleComplete(item._id);
                            setSyllabus(syllabus.map(s => s._id === item._id ? updated : s));
                          } catch (error) {
                            alert('Failed to toggle completion');
                          }
                        }}
                        className="bg-green-500 hover:bg-green-600 text-white px-3 py-2 rounded-xl font-bold text-xs transition-all duration-300 hover:scale-105"
                        title="Toggle Complete"
                      >
                        {item.completed ? '↩️' : '✓'}
                      </button>
                      <button
                        onClick={async () => {
                          if (window.confirm(`Delete "${item.topic}"?`)) {
                            try {
                              await syllabusAPI.delete(item._id);
                              setSyllabus(syllabus.filter(s => s._id !== item._id));
                              alert('✅ Syllabus checkpoint deleted!');
                            } catch (error) {
                              alert('❌ Failed to delete');
                            }
                          }
                        }}
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-xl font-bold text-xs transition-all duration-300 hover:scale-105"
                        title="Delete"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Assignments Management */}
      {activeTab === 'assignments' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => {
                setFormData({});
                setShowModal('addAssignment');
              }}
              className="btn-primary"
            >
              ➕ Add New Assignment
            </button>
            <div className="text-sm font-semibold text-gray-600">
              Total: {assignments.length} assignments
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 max-h-[600px] overflow-y-auto pr-2">
            {assignments.length === 0 ? (
              <div className="card text-center py-12">
                <p className="text-gray-500 font-medium">No assignments yet. Click "Add New Assignment" to create one.</p>
              </div>
            ) : (
              assignments.map((assignment) => (
                <div key={assignment._id} className="card group hover:border-purple-300">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                          assignment.priority === 'high' ? 'bg-red-100 text-red-700' :
                          assignment.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-green-100 text-green-700'
                        }`}>
                          {assignment.priority.toUpperCase()}
                        </span>
                        <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-bold">
                          {assignment.subject}
                        </span>
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                          assignment.status === 'pending' ? 'bg-gray-100 text-gray-700' :
                          assignment.status === 'submitted' ? 'bg-blue-100 text-blue-700' :
                          'bg-green-100 text-green-700'
                        }`}>
                          {assignment.status.toUpperCase()}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2">{assignment.title}</h3>
                      <p className="text-sm text-gray-600 mb-2">{assignment.description}</p>
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <span>📅 Due: {new Date(assignment.deadline).toLocaleDateString()}</span>
                        <span>📊 {assignment.totalMarks} marks</span>
                        <span>👨‍🏫 {assignment.assignedBy}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 ml-4">
                      <button
                        onClick={async () => {
                          if (window.confirm(`Delete "${assignment.title}"?`)) {
                            try {
                              await assignmentsAPI.delete(assignment._id);
                              setAssignments(assignments.filter(a => a._id !== assignment._id));
                              alert('✅ Assignment deleted!');
                            } catch (error) {
                              alert('❌ Failed to delete');
                            }
                          }
                        }}
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-xl font-bold text-xs transition-all duration-300 hover:scale-105"
                        title="Delete"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Modals */}
      {/* Add Resource Modal */}
      {showModal === 'addResource' && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl p-6 max-w-2xl w-full my-8">
            <h2 className="text-2xl font-bold gradient-text mb-4">Upload New Resource</h2>
            <form onSubmit={handleAddResource} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Resource Title <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title || ''}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition-all duration-300 outline-none font-medium"
                  placeholder="e.g., Data Structures Complete Guide"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Subject <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject || ''}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition-all duration-300 outline-none font-medium"
                    placeholder="e.g., DSA, DBMS, AI"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Resource Type <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="type"
                    value={formData.type || ''}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition-all duration-300 outline-none font-medium"
                  >
                    <option value="">Select Type</option>
                    <option value="PDF">📄 PDF Document</option>
                    <option value="Video">🎥 Video</option>
                    <option value="PPT">📊 PowerPoint</option>
                    <option value="DOC">📝 Word Document</option>
                    <option value="XLS">📈 Excel Sheet</option>
                    <option value="ZIP">📦 ZIP Archive</option>
                    <option value="Link">🔗 External Link</option>
                    <option value="Image">🖼️ Image/Diagram</option>
                    <option value="Audio">🎵 Audio</option>
                    <option value="Code">💻 Code File</option>
                    <option value="Other">📁 Other</option>
                  </select>
                </div>
              </div>

              {/* Conditional fields based on type */}
              {formData.type === 'Link' ? (
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    URL <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="url"
                    name="url"
                    value={formData.url || ''}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition-all duration-300 outline-none font-medium"
                    placeholder="https://example.com/resource"
                  />
                </div>
              ) : (
                <>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      File Upload <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <input
                        type="file"
                        name="file"
                        onChange={(e) => {
                          const file = e.target.files[0];
                          if (file) {
                            setFormData({
                              ...formData,
                              fileName: file.name,
                              size: (file.size / (1024 * 1024)).toFixed(2) + ' MB'
                            });
                          }
                        }}
                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition-all duration-300 outline-none font-medium file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-purple-50 file:text-purple-700 hover:file:bg-purple-100"
                        accept="*/*"
                      />
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      Supports: PDF, DOC, PPT, XLS, ZIP, Images, Videos, Audio, and more
                    </p>
                  </div>

                  {formData.fileName && (
                    <div className="bg-green-50 border-2 border-green-200 rounded-xl p-3">
                      <p className="text-sm font-semibold text-green-800">
                        ✅ File Selected: {formData.fileName}
                      </p>
                      {formData.size && (
                        <p className="text-xs text-green-700 mt-1">Size: {formData.size}</p>
                      )}
                    </div>
                  )}
                </>
              )}

              <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4">
                <p className="text-sm font-semibold text-blue-800 mb-2">💡 Supported Formats:</p>
                <div className="text-xs text-blue-700 space-y-1">
                  <p>• <strong>Documents:</strong> PDF, DOC, DOCX, TXT</p>
                  <p>• <strong>Presentations:</strong> PPT, PPTX</p>
                  <p>• <strong>Spreadsheets:</strong> XLS, XLSX, CSV</p>
                  <p>• <strong>Media:</strong> MP4, MP3, JPG, PNG, GIF</p>
                  <p>• <strong>Archives:</strong> ZIP, RAR, 7Z</p>
                  <p>• <strong>Code:</strong> PY, JS, JAVA, CPP, etc.</p>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-bold transition-all duration-300 hover:scale-105"
                >
                  📤 Upload Resource
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(null);
                    setFormData({});
                  }}
                  className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl font-bold hover:bg-gray-300 transition-all duration-300"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Event Modal */}
      {showModal === 'editEvent' && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold gradient-text mb-4">Edit Event</h2>
            <form onSubmit={handleEditEvent} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Event Title</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title || ''}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition-all duration-300 outline-none font-medium"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Organizer</label>
                <input
                  type="text"
                  name="organizer"
                  value={formData.organizer || ''}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition-all duration-300 outline-none font-medium"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Date</label>
                  <input
                    type="text"
                    name="date"
                    value={formData.date || ''}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition-all duration-300 outline-none font-medium"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Time</label>
                  <input
                    type="text"
                    name="time"
                    value={formData.time || ''}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition-all duration-300 outline-none font-medium"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Description</label>
                <textarea
                  name="description"
                  value={formData.description || ''}
                  onChange={handleChange}
                  rows="3"
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition-all duration-300 outline-none font-medium"
                />
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-bold  transition-all duration-300 hover:scale-105"
                >
                  Save Changes
                </button>
                <button
                  type="button"
                  onClick={() => setShowModal(null)}
                  className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl font-bold hover:bg-gray-300 transition-all duration-300"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Club Modal */}
      {showModal === 'addClub' && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold gradient-text mb-4">Add New Club</h2>
            <form onSubmit={handleAddClub} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Club Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name || ''}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition-all duration-300 outline-none font-medium"
                  placeholder="e.g., Coding Club"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Category</label>
                <select
                  name="category"
                  value={formData.category || ''}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition-all duration-300 outline-none font-medium"
                >
                  <option value="">Select Category</option>
                  <option value="Technical">Technical</option>
                  <option value="Cultural">Cultural</option>
                  <option value="Sports">Sports</option>
                  <option value="Arts">Arts</option>
                  <option value="Business">Business</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Description</label>
                <textarea
                  name="description"
                  value={formData.description || ''}
                  onChange={handleChange}
                  required
                  rows="3"
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition-all duration-300 outline-none font-medium"
                  placeholder="Describe the club's activities and goals"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Initial Member Count</label>
                <input
                  type="number"
                  name="members"
                  value={formData.members || ''}
                  onChange={handleChange}
                  required
                  min="0"
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition-all duration-300 outline-none font-medium"
                  placeholder="0"
                />
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-bold  transition-all duration-300 hover:scale-105"
                >
                  Add Club
                </button>
                <button
                  type="button"
                  onClick={() => setShowModal(null)}
                  className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl font-bold hover:bg-gray-300 transition-all duration-300"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Club Modal */}
      {showModal === 'editClub' && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold gradient-text mb-4">Edit Club</h2>
            <form onSubmit={handleEditClub} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Club Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name || ''}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition-all duration-300 outline-none font-medium"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Category</label>
                <select
                  name="category"
                  value={formData.category || ''}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition-all duration-300 outline-none font-medium"
                >
                  <option value="">Select Category</option>
                  <option value="Technical">Technical</option>
                  <option value="Cultural">Cultural</option>
                  <option value="Sports">Sports</option>
                  <option value="Arts">Arts</option>
                  <option value="Business">Business</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Description</label>
                <textarea
                  name="description"
                  value={formData.description || ''}
                  onChange={handleChange}
                  required
                  rows="3"
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition-all duration-300 outline-none font-medium"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Number of Members</label>
                <input
                  type="number"
                  name="members"
                  value={formData.members || ''}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition-all duration-300 outline-none font-medium"
                />
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-bold  transition-all duration-300 hover:scale-105"
                >
                  Save Changes
                </button>
                <button
                  type="button"
                  onClick={() => setShowModal(null)}
                  className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl font-bold hover:bg-gray-300 transition-all duration-300"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add College Modal */}
      {showModal === 'addCollege' && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold gradient-text mb-4">Add New College</h2>
            <form onSubmit={handleAddCollege} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">College Name</label>
                <input
                  type="text"
                  name="collegeName"
                  value={formData.collegeName || ''}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition-all duration-300 outline-none font-medium"
                  placeholder="e.g., Indian Institute of Technology, Delhi"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Branches (comma-separated)</label>
                <input
                  type="text"
                  name="branches"
                  value={formData.branches || ''}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition-all duration-300 outline-none font-medium"
                  placeholder="e.g., Computer Science, Electronics, Mechanical"
                />
                <p className="text-xs text-gray-500 mt-1">Separate multiple branches with commas</p>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Years (comma-separated)</label>
                <input
                  type="text"
                  name="years"
                  value={formData.years || ''}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition-all duration-300 outline-none font-medium"
                  placeholder="e.g., 1st Year, 2nd Year, 3rd Year, 4th Year"
                />
                <p className="text-xs text-gray-500 mt-1">Separate multiple years with commas</p>
              </div>
              <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4">
                <p className="text-sm font-semibold text-blue-800 mb-2">💡 Example:</p>
                <p className="text-xs text-blue-700">
                  <strong>Branches:</strong> Computer Science, Information Technology, Electronics<br/>
                  <strong>Years:</strong> 1st Year, 2nd Year, 3rd Year, 4th Year
                </p>
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-bold  transition-all duration-300 hover:scale-105"
                >
                  Add College
                </button>
                <button
                  type="button"
                  onClick={() => setShowModal(null)}
                  className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl font-bold hover:bg-gray-300 transition-all duration-300"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit College Modal */}
      {showModal === 'editCollege' && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold gradient-text mb-4">Edit College</h2>
            <form onSubmit={handleEditCollege} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">College Name</label>
                <input
                  type="text"
                  name="collegeName"
                  value={formData.collegeName || ''}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition-all duration-300 outline-none font-medium"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Branches (comma-separated)</label>
                <input
                  type="text"
                  name="branches"
                  value={formData.branches || ''}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition-all duration-300 outline-none font-medium"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Years (comma-separated)</label>
                <input
                  type="text"
                  name="years"
                  value={formData.years || ''}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition-all duration-300 outline-none font-medium"
                />
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-bold  transition-all duration-300 hover:scale-105"
                >
                  Save Changes
                </button>
                <button
                  type="button"
                  onClick={() => setShowModal(null)}
                  className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl font-bold hover:bg-gray-300 transition-all duration-300"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Syllabus Modal */}
      {showModal === 'addSyllabus' && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold gradient-text mb-4">Add Syllabus Checkpoint</h2>
            <form onSubmit={async (e) => {
              e.preventDefault();
              try {
                const newSyllabus = await syllabusAPI.create({
                  subject: formData.subject,
                  topic: formData.topic,
                  description: formData.description,
                  targetDate: formData.targetDate,
                  week: parseInt(formData.week)
                });
                setSyllabus([newSyllabus, ...syllabus]);
                setShowModal(null);
                setFormData({});
                alert('✅ Syllabus checkpoint added successfully!');
              } catch (error) {
                alert('❌ Failed to add syllabus checkpoint');
              }
            }} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Subject <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject || ''}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition-all duration-300 outline-none font-medium"
                  placeholder="e.g., Data Structures, DBMS"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Topic <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="topic"
                  value={formData.topic || ''}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition-all duration-300 outline-none font-medium"
                  placeholder="e.g., Binary Trees, Normalization"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Description</label>
                <textarea
                  name="description"
                  value={formData.description || ''}
                  onChange={handleChange}
                  rows="3"
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition-all duration-300 outline-none font-medium"
                  placeholder="Brief description of the topic"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Week Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    name="week"
                    value={formData.week || ''}
                    onChange={handleChange}
                    required
                    min="1"
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition-all duration-300 outline-none font-medium"
                    placeholder="1"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Target Date <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    name="targetDate"
                    value={formData.targetDate || ''}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition-all duration-300 outline-none font-medium"
                  />
                </div>
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-bold  transition-all duration-300 hover:scale-105"
                >
                  Add Checkpoint
                </button>
                <button
                  type="button"
                  onClick={() => setShowModal(null)}
                  className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl font-bold hover:bg-gray-300 transition-all duration-300"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Assignment Modal */}
      {showModal === 'addAssignment' && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold gradient-text mb-4">Add New Assignment</h2>
            <form onSubmit={async (e) => {
              e.preventDefault();
              try {
                const newAssignment = await assignmentsAPI.create({
                  title: formData.title,
                  subject: formData.subject,
                  description: formData.description,
                  deadline: formData.deadline,
                  totalMarks: parseInt(formData.totalMarks) || 100,
                  assignedBy: formData.assignedBy || 'Admin',
                  priority: formData.priority || 'medium'
                });
                setAssignments([newAssignment, ...assignments]);
                setShowModal(null);
                setFormData({});
                alert('✅ Assignment added successfully!');
              } catch (error) {
                alert('❌ Failed to add assignment');
              }
            }} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Assignment Title <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title || ''}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition-all duration-300 outline-none font-medium"
                  placeholder="e.g., DSA Assignment 1 - Binary Trees"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Subject <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject || ''}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition-all duration-300 outline-none font-medium"
                  placeholder="e.g., Data Structures, DBMS"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="description"
                  value={formData.description || ''}
                  onChange={handleChange}
                  required
                  rows="3"
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition-all duration-300 outline-none font-medium"
                  placeholder="Detailed description of the assignment"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Deadline <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    name="deadline"
                    value={formData.deadline || ''}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition-all duration-300 outline-none font-medium"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Total Marks <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    name="totalMarks"
                    value={formData.totalMarks || '100'}
                    onChange={handleChange}
                    required
                    min="1"
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition-all duration-300 outline-none font-medium"
                    placeholder="100"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Assigned By <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="assignedBy"
                    value={formData.assignedBy || ''}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition-all duration-300 outline-none font-medium"
                    placeholder="Prof. Name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Priority</label>
                  <select
                    name="priority"
                    value={formData.priority || 'medium'}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition-all duration-300 outline-none font-medium"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-bold  transition-all duration-300 hover:scale-105"
                >
                  Add Assignment
                </button>
                <button
                  type="button"
                  onClick={() => setShowModal(null)}
                  className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl font-bold hover:bg-gray-300 transition-all duration-300"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
        </div>
      )}
    </div>
  );
};

export default AdminPanel;


