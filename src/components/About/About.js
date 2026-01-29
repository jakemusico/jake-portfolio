import React from 'react';
import './About.css';

function About() {
  return (
    <section id="about" className="about">
      <div className="about-container">
        <h2 className="section-title">About Me</h2>
        <div className="section-divider"></div>
        
        <div className="about-content">
          <div className="about-image-wrapper">
            <img 
              src="/jake.jpg" 
              alt="Jake Musico Profile" 
              className="about-image"
            />
          </div>

          <div className="about-text">
            <h3 className="about-subtitle">Who I Am</h3>
            <p className="about-paragraph">
              I'm a passionate web developer with a strong foundation in modern web technologies. I specialize in building responsive, 
              user-centric applications using React, JavaScript, and Node.js. With a keen eye for design and a love for clean code, I create 
              experiences that not only look great but perform exceptionally well.
            </p>
            <p className="about-paragraph">
              When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, or 
              collaborating with fellow developers to solve challenging problems.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
