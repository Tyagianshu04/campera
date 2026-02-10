import React, { useState } from 'react';
import axios from 'axios';

const Assignments = ({ userId }) => {
  
  // Function to award XP for completing actions
  const awardXP = async (amount, action) => {
    if (!userId) return;
    
    try {
      const response = await axios.post(`http://localhost:5000/api/gamification/${userId}/xp`, {
        amount,
        action
      });
      
      // Show notification if leveled up or unlocked badge
      if (response.data.leveledUp) {
        alert(`🎉 LEVEL UP! You're now Level ${response.data.newLevel}: ${response.data.newTitle}!`);
      }
      
      if (response.data.newBadges && response.data.newBadges.length > 0) {
        response.data.newBadges.forEach(badge => {
          alert(`🏅 Badge Unlocked: ${badge.name} ${badge.icon}!`);
        });
      }
      
      // Update stat
      await axios.post(`http://localhost:5000/api/gamification/${userId}/stat`, {
        stat: 'assignmentsCompleted',
        increment: 1
      });
    } catch (error) {
      console.error('Error awarding XP:', error);
    }
  };
  
  const [activeTab, setActiveTab] = useState('upcoming'); // 'upcoming', 'in-progress', 'submitted'
  const [assignments, setAssignments] = useState([
    {
      id: 1,
      title: 'Data Structures Assignment',
      subject: 'DSA',
      dueDate: 'Oct 10, 2025',
      status: 'pending',
      description: 'Implement Binary Search Tree with insertion and deletion operations',
      marks: 50
    },
    {
      id: 2,
      title: 'DBMS Mini Project',
      subject: 'DBMS',
      dueDate: 'Oct 15, 2025',
      status: 'pending',
      description: 'Design and implement a library management system',
      marks: 100
    },
    {
      id: 3,
      title: 'AI Lab Report',
      subject: 'AI',
      dueDate: 'Oct 12, 2025',
      status: 'in-progress',
      description: 'Complete lab report on supervised learning algorithms',
      marks: 30,
      startedAt: new Date().toISOString()
    },
    {
      id: 4,
      title: 'Web Dev Portfolio',
      subject: 'Web Development',
      dueDate: 'Oct 20, 2025',
      status: 'pending',
      description: 'Create a personal portfolio website using React',
      marks: 75
    },
    {
      id: 5,
      title: 'OS Assignment',
      subject: 'Operating Systems',
      dueDate: 'Sep 30, 2025',
      status: 'submitted',
      description: 'Process scheduling algorithms implementation',
      marks: 40,
      score: 38,
      submittedAt: '2025-09-29T14:30:00'
    }
  ]);

  // Start working on assignment
  const handleStartAssignment = (assignmentId) => {
    setAssignments(assignments.map(assignment => 
      assignment.id === assignmentId 
        ? { ...assignment, status: 'in-progress', startedAt: new Date().toISOString() }
        : assignment
    ));
  };

  // Handle assignment submission (tracker only - no file upload)
  const handleSubmit = (assignmentId) => {
    // Simply update assignment status to submitted
    setAssignments(assignments.map(assignment => 
      assignment.id === assignmentId 
        ? { 
            ...assignment, 
            status: 'submitted',
            submittedAt: new Date().toISOString()
          }
        : assignment
    ));
    
    // Award XP for submitting assignment
    awardXP(50, 'Assignment Submitted');
    
    // Switch to submitted tab to show the result
    setActiveTab('submitted');
    console.log('Assignment marked as submitted:', assignmentId);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'submitted': return 'bg-green-100 text-green-700 border-green-200';
      case 'in-progress': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'pending': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  // Filter assignments by tab
  const getFilteredAssignments = () => {
    switch (activeTab) {
      case 'upcoming':
        return assignments.filter(a => a.status === 'pending');
      case 'in-progress':
        return assignments.filter(a => a.status === 'in-progress');
      case 'submitted':
        return assignments.filter(a => a.status === 'submitted');
      default:
        return assignments;
    }
  };

  const filteredAssignments = getFilteredAssignments();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="card">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-black bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 bg-clip-text text-transparent font-bold mb-2">My Assignments</h1>
            <p className="text-gray-700 font-semibold">Track and submit your assignments</p>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-4 py-3 rounded-xl text-center">
              <div className="text-xs font-semibold">Upcoming</div>
              <div className="text-2xl font-black">{assignments.filter(a => a.status === 'pending').length}</div>
            </div>
            <div className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-4 py-3 rounded-xl text-center">
              <div className="text-xs font-semibold">In Progress</div>
              <div className="text-2xl font-black">{assignments.filter(a => a.status === 'in-progress').length}</div>
            </div>
            <div className="bg-gradient-to-r from-green-500 to-teal-500 text-white px-4 py-3 rounded-xl text-center">
              <div className="text-xs font-semibold">Submitted</div>
              <div className="text-2xl font-black">{assignments.filter(a => a.status === 'submitted').length}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="card">
        <div className="flex gap-4">
          <button
            onClick={() => setActiveTab('upcoming')}
            className={`flex-1 py-3 px-6 rounded-xl font-bold transition-all duration-300 ${
              activeTab === 'upcoming'
                ? 'bg-gradient-to-r from-red-600 to-orange-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            📋 Upcoming Deadlines ({assignments.filter(a => a.status === 'pending').length})
          </button>
          <button
            onClick={() => setActiveTab('in-progress')}
            className={`flex-1 py-3 px-6 rounded-xl font-bold transition-all duration-300 ${
              activeTab === 'in-progress'
                ? 'bg-gradient-to-r from-yellow-600 to-orange-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            ⏳ In Progress ({assignments.filter(a => a.status === 'in-progress').length})
          </button>
          <button
            onClick={() => setActiveTab('submitted')}
            className={`flex-1 py-3 px-6 rounded-xl font-bold transition-all duration-300 ${
              activeTab === 'submitted'
                ? 'bg-gradient-to-r from-green-600 to-teal-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            ✅ Submitted ({assignments.filter(a => a.status === 'submitted').length})
          </button>
        </div>
      </div>

      {/* Assignments List */}
      <div className="grid grid-cols-1 gap-6">
        {filteredAssignments.length === 0 ? (
          <div className="card text-center py-12">
            <div className="text-6xl mb-4">
              {activeTab === 'upcoming' && '📋'}
              {activeTab === 'in-progress' && '⏳'}
              {activeTab === 'submitted' && '✅'}
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              No {activeTab === 'upcoming' ? 'Upcoming' : activeTab === 'in-progress' ? 'In Progress' : 'Submitted'} Assignments
            </h3>
            <p className="text-gray-600 font-medium">
              {activeTab === 'upcoming' && 'All caught up! No pending assignments.'}
              {activeTab === 'in-progress' && 'Start working on an assignment to track your progress.'}
              {activeTab === 'submitted' && 'Submit your assignments to see them here.'}
            </p>
          </div>
        ) : (
          filteredAssignments.map((assignment) => (
            <div key={assignment.id} className="card group hover:border-purple-300">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-bold gradient-text">{assignment.title}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold border-2 ${getStatusColor(assignment.status)}`}>
                      {assignment.status.replace('-', ' ').toUpperCase()}
                    </span>
                  </div>
                  <p className="text-sm text-purple-600 font-semibold mb-2">{assignment.subject}</p>
                  <p className="text-gray-600 font-medium mb-3">{assignment.description}</p>
                  <div className="flex items-center gap-6 text-sm mb-4">
                    <div className="flex items-center gap-2">
                      <span className="text-gray-500 font-semibold">Due Date:</span>
                      <span className="font-bold text-gray-900">{assignment.dueDate}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-gray-500 font-semibold">Max Marks:</span>
                      <span className="font-bold text-gray-900">{assignment.marks}</span>
                    </div>
                    {assignment.score !== undefined && (
                      <div className="flex items-center gap-2">
                        <span className="text-gray-500 font-semibold">Score:</span>
                        <span className="font-bold text-green-600">{assignment.score}/{assignment.marks}</span>
                      </div>
                    )}
                    {assignment.submittedAt && (
                      <div className="flex items-center gap-2">
                        <span className="text-gray-500 font-semibold">Submitted:</span>
                        <span className="font-bold text-gray-900">{new Date(assignment.submittedAt).toLocaleDateString()}</span>
                      </div>
                    )}
                  </div>
                </div>
                {(assignment.status === 'pending' || assignment.status === 'in-progress') && (
                  <div className="flex flex-col gap-3">
                    {assignment.status === 'pending' && (
                      <button 
                        onClick={() => handleStartAssignment(assignment.id)}
                        className="bg-gradient-to-r from-yellow-600 to-orange-600 text-white px-6 py-3 rounded-xl font-bold transition-all duration-300 hover:scale-105 whitespace-nowrap"
                      >
                        ▶️ Start
                      </button>
                    )}
                    <button 
                      onClick={() => handleSubmit(assignment.id)}
                      className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl font-bold transition-all duration-300 hover:scale-105 whitespace-nowrap"
                    >
                      📤 Submit
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Assignments;
