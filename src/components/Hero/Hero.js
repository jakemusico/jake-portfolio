import React from 'react';
import useTypewriter from '../../hooks/useTypewriter';
import './Hero.css';

function Hero() {
  const { displayedText, isComplete } = useTypewriter("Hi, I'm Jake Musico", 100, 300);

  const scrollToContact = (e) => {
    e.preventDefault();
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">
          {displayedText}
          <span className={`cursor ${isComplete ? 'complete' : ''}`}></span>
        </h1>
        <div className="hero-divider"></div>
        <p className="hero-description">
          A passionate full-stack web developer dedicated to creating beautiful, user-friendly
          applications. With a deep understanding of both front-end and back-end technologies, I
          specialize in building responsive, scalable, and intuitive digital solutions. My goal is to craft
          seamless user experiences while ensuring that every project is clean, efficient, and
          maintainable.
        </p>
        <button className="cta-button" onClick={scrollToContact}>
          Get In Touch
        </button>
      </div>
    </section>
  );
}

export default Hero;
