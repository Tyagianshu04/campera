import React from 'react';

const SkillTags = () => {
  const skills = [
    { name: 'DSA', gradient: 'from-blue-500 to-cyan-500', icon: '⚡' },
    { name: 'DBMS', gradient: 'from-green-500 to-emerald-500', icon: '💾' },
    { name: 'AI', gradient: 'from-purple-500 to-pink-500', icon: '🤖' },
    { name: 'Web Development', gradient: 'from-pink-500 to-rose-500', icon: '🌐' },
    { name: 'Machine Learning', gradient: 'from-indigo-500 to-purple-500', icon: '🧠' },
    { name: 'Cloud Computing', gradient: 'from-cyan-500 to-blue-500', icon: '☁️' },
  ];

  return (
    <div className="card animate-float">
      <div className="flex items-center mb-6">
        <div className="w-1 h-8 bg-gradient-to-b from-blue-600 to-purple-600 rounded-full mr-3"></div>
        <h2 className="text-2xl font-bold gradient-text">Skills & Focus Areas</h2>
      </div>
      <div className="flex flex-wrap gap-3">
        {skills.map((skill, index) => (
          <span
            key={index}
            className={`group relative bg-gradient-to-r ${skill.gradient} text-white px-6 py-3 rounded-2xl text-sm font-bold transition-all duration-300 hover:scale-110  cursor-pointer`}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <span className="mr-2">{skill.icon}</span>
            {skill.name}
          </span>
        ))}
      </div>
    </div>
  );
};

export default SkillTags;

