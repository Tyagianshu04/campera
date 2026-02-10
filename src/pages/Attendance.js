import React, { useState } from 'react';

const Attendance = () => {
  // Mock attendance data - In production, this would come from your backend
  const [attendanceData] = useState([
    {
      id: 1,
      subject: 'Data Structures',
      totalClasses: 45,
      attended: 42,
      percentage: 93.3,
      recentClasses: [
        { date: '2024-01-15', status: 'present' },
        { date: '2024-01-12', status: 'present' },
        { date: '2024-01-10', status: 'present' },
        { date: '2024-01-08', status: 'absent' },
        { date: '2024-01-05', status: 'present' }
      ]
    },
    {
      id: 2,
      subject: 'Database Management',
      totalClasses: 40,
      attended: 38,
      percentage: 95.0,
      recentClasses: [
        { date: '2024-01-15', status: 'present' },
        { date: '2024-01-13', status: 'present' },
        { date: '2024-01-11', status: 'present' },
        { date: '2024-01-09', status: 'absent' },
        { date: '2024-01-06', status: 'present' }
      ]
    },
    {
      id: 3,
      subject: 'Computer Networks',
      totalClasses: 42,
      attended: 35,
      percentage: 83.3,
      recentClasses: [
        { date: '2024-01-15', status: 'present' },
        { date: '2024-01-12', status: 'absent' },
        { date: '2024-01-10', status: 'present' },
        { date: '2024-01-08', status: 'absent' },
        { date: '2024-01-05', status: 'present' }
      ]
    },
    {
      id: 4,
      subject: 'Operating Systems',
      totalClasses: 38,
      attended: 30,
      percentage: 78.9,
      recentClasses: [
        { date: '2024-01-14', status: 'present' },
        { date: '2024-01-11', status: 'absent' },
        { date: '2024-01-09', status: 'present' },
        { date: '2024-01-07', status: 'absent' },
        { date: '2024-01-04', status: 'present' }
      ]
    },
    {
      id: 5,
      subject: 'Software Engineering',
      totalClasses: 35,
      attended: 23,
      percentage: 65.7,
      recentClasses: [
        { date: '2024-01-15', status: 'absent' },
        { date: '2024-01-13', status: 'present' },
        { date: '2024-01-11', status: 'absent' },
        { date: '2024-01-09', status: 'absent' },
        { date: '2024-01-06', status: 'present' }
      ]
    }
  ]);

  // Calculate overall attendance
  const totalClasses = attendanceData.reduce((sum, subject) => sum + subject.totalClasses, 0);
  const totalAttended = attendanceData.reduce((sum, subject) => sum + subject.attended, 0);
  const overallPercentage = ((totalAttended / totalClasses) * 100).toFixed(1);

  // Get status color
  const getStatusColor = (percentage) => {
    if (percentage >= 85) return 'green';
    if (percentage >= 75) return 'yellow';
    return 'red';
  };

  const getStatusText = (percentage) => {
    if (percentage >= 85) return 'Excellent';
    if (percentage >= 75) return 'Warning';
    return 'Critical';
  };

  const getProgressColor = (percentage) => {
    if (percentage >= 85) return 'from-emerald-500 to-teal-600';
    if (percentage >= 75) return 'from-yellow-500 to-orange-600';
    return 'from-red-500 to-pink-600';
  };

  const getCardBorderColor = (percentage) => {
    if (percentage >= 85) return 'border-emerald-200 hover:border-emerald-300';
    if (percentage >= 75) return 'border-yellow-200 hover:border-yellow-300';
    return 'border-red-200 hover:border-red-300';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="card">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-3xl font-black gradient-text-teal mb-2">Attendance Tracker</h1>
            <p className="text-gray-700 font-medium">Monitor your class attendance and maintain consistency</p>
          </div>
          
          {/* Overall Stats */}
          <div className="flex items-center gap-4">
            <div className={`bg-gradient-to-br ${
              overallPercentage >= 85 ? 'from-emerald-50 to-teal-50 border-emerald-200' :
              overallPercentage >= 75 ? 'from-yellow-50 to-orange-50 border-yellow-200' :
              'from-red-50 to-pink-50 border-red-200'
            } border-2 px-6 py-3 rounded-xl`}>
              <p className={`text-xs font-bold uppercase tracking-wide mb-1 ${
                overallPercentage >= 85 ? 'text-emerald-700' :
                overallPercentage >= 75 ? 'text-yellow-700' :
                'text-red-700'
              }`}>Overall Attendance</p>
              <p className={`text-2xl font-black ${
                overallPercentage >= 85 ? 'text-emerald-900' :
                overallPercentage >= 75 ? 'text-yellow-900' :
                'text-red-900'
              }`}>{overallPercentage}%</p>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-200 px-6 py-3 rounded-xl">
              <p className="text-xs font-bold text-blue-700 uppercase tracking-wide mb-1">Total Classes</p>
              <p className="text-2xl font-black text-blue-900">{totalAttended} / {totalClasses}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Attendance Threshold Info */}
      <div className="card bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center flex-shrink-0">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-bold text-gray-900 mb-2">Attendance Requirements</h3>
            <div className="space-y-2 text-sm font-medium text-gray-700">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
                <span><strong>85% or above:</strong> Excellent standing - You're on track!</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <span><strong>75% - 84%:</strong> Warning zone - Improve attendance to avoid penalties</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <span><strong>Below 75%:</strong> Critical - Risk of detention or exam restrictions</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subject-wise Attendance */}
      <div className="space-y-4">
        {attendanceData.map((subject) => {
          const statusColor = getStatusColor(subject.percentage);
          const statusText = getStatusText(subject.percentage);
          const classesNeeded = Math.max(0, Math.ceil((0.75 * (subject.totalClasses + 1) - subject.attended)));

          return (
            <div
              key={subject.id}
              className={`card border-2 ${getCardBorderColor(subject.percentage)} transition-all duration-300`}
            >
              <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                {/* Subject Info */}
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <h3 className="text-xl font-bold text-gray-900">{subject.subject}</h3>
                    <span className={`bg-gradient-to-r ${getProgressColor(subject.percentage)} text-white text-xs font-bold px-3 py-1 rounded-full`}>
                      {statusText}
                    </span>
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-bold text-gray-700">Attendance Progress</span>
                      <span className="text-lg font-black text-gray-900">{subject.percentage}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-r ${getProgressColor(subject.percentage)} transition-all duration-500`}
                        style={{ width: `${subject.percentage}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="flex flex-wrap gap-6">
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-lg flex items-center justify-center">
                        <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-xs font-bold text-gray-600 uppercase">Total</p>
                        <p className="text-lg font-black text-gray-900">{subject.totalClasses}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-lg flex items-center justify-center">
                        <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-xs font-bold text-gray-600 uppercase">Present</p>
                        <p className="text-lg font-black text-emerald-700">{subject.attended}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 bg-gradient-to-br from-red-100 to-pink-100 rounded-lg flex items-center justify-center">
                        <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-xs font-bold text-gray-600 uppercase">Absent</p>
                        <p className="text-lg font-black text-red-700">{subject.totalClasses - subject.attended}</p>
                      </div>
                    </div>
                  </div>

                  {/* Warning Message */}
                  {subject.percentage < 75 && (
                    <div className="mt-4 p-3 bg-red-50 border-2 border-red-200 rounded-lg">
                      <p className="text-sm font-bold text-red-800">
                        ⚠️ You need to attend the next <strong>{classesNeeded}</strong> consecutive classes to reach 75% attendance.
                      </p>
                    </div>
                  )}
                </div>

                {/* Recent Classes */}
                <div className="lg:w-64 flex-shrink-0">
                  <h4 className="text-sm font-bold text-gray-700 mb-3">Recent Classes</h4>
                  <div className="space-y-2">
                    {subject.recentClasses.map((classRecord, index) => (
                      <div
                        key={index}
                        className={`flex items-center justify-between p-3 rounded-lg border-2 ${
                          classRecord.status === 'present'
                            ? 'bg-emerald-50 border-emerald-200'
                            : 'bg-red-50 border-red-200'
                        }`}
                      >
                        <span className="text-sm font-bold text-gray-900">
                          {new Date(classRecord.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </span>
                        <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                          classRecord.status === 'present'
                            ? 'bg-emerald-600 text-white'
                            : 'bg-red-600 text-white'
                        }`}>
                          {classRecord.status === 'present' ? 'P' : 'A'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Attendance;
