import React, { useState, useEffect } from 'react';
import { syllabusAPI } from '../services/api';

const Syllabus = () => {
  const [syllabus, setSyllabus] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedSubject, setSelectedSubject] = useState('all');
  const [selectedWeek, setSelectedWeek] = useState('all');

  useEffect(() => {
    const loadSyllabus = async () => {
      try {
        setLoading(true);
        const data = await syllabusAPI.getAll();
        setSyllabus(data || []);
      } catch (error) {
        console.error('Failed to load syllabus:', error);
      } finally {
        setLoading(false);
      }
    };
    loadSyllabus();
  }, []);

  // Get unique subjects and weeks
  const subjects = ['all', ...new Set(syllabus.map(item => item.subject))];
  const weeks = ['all', ...new Set(syllabus.map(item => item.week).filter(w => w))].sort((a, b) => {
    if (a === 'all') return -1;
    if (b === 'all') return 1;
    return a - b;
  });

  // Filter syllabus
  const filteredSyllabus = syllabus.filter(item => {
    const subjectMatch = selectedSubject === 'all' || item.subject === selectedSubject;
    const weekMatch = selectedWeek === 'all' || item.week === parseInt(selectedWeek);
    return subjectMatch && weekMatch;
  });

  // Group by subject
  const groupedSyllabus = filteredSyllabus.reduce((acc, item) => {
    if (!acc[item.subject]) {
      acc[item.subject] = [];
    }
    acc[item.subject].push(item);
    return acc;
  }, {});

  // Calculate progress
  const completedCount = syllabus.filter(item => item.completed).length;
  const totalCount = syllabus.length;
  const progressPercentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-b-4 border-teal-600 mb-4"></div>
          <p className="text-xl font-semibold text-gray-700">Loading syllabus...</p>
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
            <h1 className="text-3xl font-black gradient-text-teal mb-2">Course Syllabus</h1>
            <p className="text-gray-700 font-medium">Track your academic progress throughout the semester</p>
          </div>
          
          {/* Progress Overview */}
          <div className="flex items-center gap-4">
            <div className="bg-gradient-to-br from-teal-50 to-cyan-50 border-2 border-teal-200 px-6 py-3 rounded-xl">
              <p className="text-xs font-bold text-teal-700 uppercase tracking-wide mb-1">Overall Progress</p>
              <p className="text-2xl font-black text-teal-900">{progressPercentage}%</p>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-200 px-6 py-3 rounded-xl">
              <p className="text-xs font-bold text-blue-700 uppercase tracking-wide mb-1">Completed</p>
              <p className="text-2xl font-black text-blue-900">{completedCount} / {totalCount}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="flex flex-wrap gap-4 items-center">
          <div className="flex-1 min-w-[200px]">
            <label className="block text-sm font-bold text-gray-700 mb-2">Filter by Subject</label>
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 transition-all outline-none font-medium bg-white"
            >
              {subjects.map(subject => (
                <option key={subject} value={subject}>
                  {subject === 'all' ? 'All Subjects' : subject}
                </option>
              ))}
            </select>
          </div>

          <div className="flex-1 min-w-[200px]">
            <label className="block text-sm font-bold text-gray-700 mb-2">Filter by Week</label>
            <select
              value={selectedWeek}
              onChange={(e) => setSelectedWeek(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 transition-all outline-none font-medium bg-white"
            >
              {weeks.map(week => (
                <option key={week} value={week}>
                  {week === 'all' ? 'All Weeks' : `Week ${week}`}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Syllabus Content */}
      {Object.keys(groupedSyllabus).length === 0 ? (
        <div className="card text-center py-16">
          <div className="max-w-md mx-auto">
            <div className="w-24 h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">No Syllabus Topics Found</h3>
            <p className="text-gray-600 font-medium">No topics match your current filters. Try adjusting your selection.</p>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {Object.entries(groupedSyllabus).map(([subject, topics]) => (
            <div key={subject} className="card">
              <div className="border-b border-gray-200 pb-4 mb-6">
                <h2 className="text-2xl font-bold text-gray-900">{subject}</h2>
                <p className="text-sm text-gray-600 font-medium mt-1">
                  {topics.filter(t => t.completed).length} of {topics.length} topics completed
                </p>
              </div>

              <div className="space-y-4">
                {topics.sort((a, b) => (a.week || 0) - (b.week || 0)).map((topic) => (
                  <div
                    key={topic._id}
                    className={`border-2 rounded-xl p-5 transition-all duration-300 ${
                      topic.completed
                        ? 'bg-gradient-to-r from-emerald-50 to-teal-50 border-emerald-200'
                        : 'bg-white border-gray-200 hover:border-teal-300'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-4 flex-1">
                        {/* Status Indicator */}
                        <div className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center ${
                          topic.completed
                            ? 'bg-gradient-to-br from-emerald-500 to-teal-600'
                            : 'bg-gradient-to-br from-gray-200 to-gray-300'
                        }`}>
                          {topic.completed ? (
                            <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                          ) : (
                            <svg className="w-7 h-7 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                            </svg>
                          )}
                        </div>

                        {/* Content */}
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-lg font-bold text-gray-900">{topic.topic}</h3>
                            {topic.week && (
                              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                                Week {topic.week}
                              </span>
                            )}
                          </div>
                          
                          {topic.description && (
                            <p className="text-gray-700 font-medium mb-3">{topic.description}</p>
                          )}

                          <div className="flex flex-wrap gap-3 items-center">
                            {topic.targetDate && (
                              <div className="flex items-center gap-2 text-sm">
                                <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                                <span className="font-semibold text-gray-700">
                                  {new Date(topic.targetDate).toLocaleDateString('en-US', { 
                                    month: 'short', 
                                    day: 'numeric',
                                    year: 'numeric'
                                  })}
                                </span>
                              </div>
                            )}

                            {topic.completed && (
                              <div className="flex items-center gap-2 text-sm">
                                <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                                <span className="font-bold text-emerald-700">Completed</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Syllabus;
