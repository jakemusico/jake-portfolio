import React from 'react';
import './Skills.css';

function Skills() {
  const skillsData = [
    {
      title: 'React.js',
      description: 'Building interactive user interfaces with modern React patterns and hooks',
      level: 95,
    },
    {
      title: 'JavaScript',
      description: 'Strong proficiency in ES6+ and async programming',
      level: 90,
    },
    {
      title: 'HTML & CSS',
      description: 'Semantic markup and responsive design with modern CSS techniques',
      level: 92,
    },
    {
      title: 'Node.js',
      description: 'Backend development with Express and RESTful API creation',
      level: 85,
    },
    {
      title: 'Web Design',
      description: 'User-centered design and UI/UX principles',
      level: 88,
    },
    {
      title: 'Responsive Design',
      description: 'Mobile-first approach ensuring seamless experiences across devices',
      level: 93,
    },
  ];

  return (
    <section id="skills" className="skills">
      <div className="skills-container">
        <h2 className="section-title">Skills</h2>
        <div className="section-divider"></div>

        <div className="skills-grid">
          {skillsData.map((skill, index) => (
            <div key={index} className="skill-card" style={{ animationDelay: `${index * 0.1}s` }}>
              <h3 className="skill-title">{skill.title}</h3>
              <p className="skill-description">{skill.description}</p>
              <div className="skill-bar">
                <div className="skill-progress" style={{ width: `${skill.level}%` }}></div>
              </div>
              <span className="skill-percentage">{skill.level}%</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
