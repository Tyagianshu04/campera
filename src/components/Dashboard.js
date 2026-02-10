import React from 'react';
import SkillTags from './SkillTags';
import BenchmarkCard from './BenchmarkCard';
import StudyTracker from './StudyTracker';
import Badges from './Badges';

const Dashboard = () => {
  return (
    <div className="space-y-6">
      {/* Skills Section */}
      <SkillTags />
      
      {/* Benchmark Comparisons */}
      <BenchmarkCard 
        title="Syllabus Progress"
        percentage={75}
        comparison="ahead of 60% of your classmates"
        icon="📚"
      />
      
      <BenchmarkCard 
        title="Attendance"
        percentage={88}
        comparison="above class average"
        icon="✅"
      />
      
      {/* Study Hours Tracker */}
      <StudyTracker />
      
      {/* Badges & Milestones */}
      <Badges />
    </div>
  );
};

export default Dashboard;
