import React from 'react';
import './Projects.css';

function Projects() {
  const projectsData = [
    {
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce application built with React and Node.js. Features include product listings, shopping cart functionality, and secure checkout process with payment integration.',
      technologies: ['React', 'Node.js', 'MongoDB'],
      link: '#',
    },
    {
      title: 'Task Management App',
      description: 'A responsive task management application with features like task creation, editing, deletion, and filtering. Built with React and localStorage for persistent data storage.',
      technologies: ['React', 'CSS3', 'JavaScript'],
      link: '#',
    },
    {
      title: 'Weather Application',
      description: 'A weather forecast application that fetches real-time data from a weather API. Features include location search, weather details, and a beautiful responsive interface.',
      technologies: ['React', 'API Integration', 'CSS'],
      link: '#',
    },
  ];

  return (
    <section id="projects" className="projects">
      <div className="projects-container">
        <h2 className="section-title">Projects</h2>
        <div className="section-divider"></div>

        <div className="projects-grid">
          {projectsData.map((project, index) => (
            <div key={index} className="project-card" style={{ animationDelay: `${index * 0.15}s` }}>
              <div className="project-header">
                <h3 className="project-title">{project.title}</h3>
              </div>
              <p className="project-description">{project.description}</p>
              <div className="project-tech">
                {project.technologies.map((tech, idx) => (
                  <span key={idx} className="tech-badge">
                    {tech}
                  </span>
                ))}
              </div>
              <a href={project.link} className="project-link">
                View Project →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
