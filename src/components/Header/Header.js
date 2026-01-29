import React from 'react';
import './Header.css';

function Header({ isDarkMode, toggleTheme }) {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo-section">
          <h1 className="logo">Jake Musico</h1>
        </div>
        <nav className="nav-menu">
          <a href="#about" className="nav-link">About</a>
          <a href="#skills" className="nav-link">Skills</a>
          <a href="#projects" className="nav-link">Projects</a>
          <a href="#contact" className="nav-link">Contact</a>
        </nav>
        <div className="theme-toggle">
          <button
            className="theme-btn"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            title={isDarkMode ? 'Light mode' : 'Dark mode'}
          >
            {isDarkMode ? '🌕' : '🌑'}
          </button>
          <a href="https://github.com/jakemusico" target="_blank" rel="noopener noreferrer" className="social-link github-link" title="GitHub">
            🐙
          </a>
        </div>
      </div>
    </header>
  );
}

export default Header;
