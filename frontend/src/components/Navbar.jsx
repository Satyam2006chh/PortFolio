import React from 'react';
import { Moon, Sun } from 'lucide-react';
import './Navbar.css';

const Navbar = ({ theme, toggleTheme }) => {
  return (
    <nav className="navbar">
      <div className="container nav-container">
        <div className="nav-brand">
          <a href="#">Satyam<span>.</span></a>
        </div>
        
        <ul className="nav-links">
          <li><a href="#">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        <div className="nav-actions">
          <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
          <a href="/Satyam_Chhabra_Resume.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-primary nav-resume-btn" download>
            Resume
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
