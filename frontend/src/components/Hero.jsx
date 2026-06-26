import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="hero" className="hero section animate-fade-in">
      <div className="container hero-container">
        <div className="hero-content">
          <p className="hero-greeting">Hello, my name is</p>
          <h1 className="hero-name">Satyam Chhabra</h1>
          
          <div className="hero-title-container">
            <h2 className="hero-title">I'm a <span className="typing-text">GenAI Engineer</span><span className="cursor-blink">|</span></h2>
          </div>
          
          <p className="hero-subtitle">
            Building intelligent applications using Large Language Models (LLMs), 
            Retrieval-Augmented Generation (RAG), and multi-agent systems. Agentic AI Developer.
          </p>
          
          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">View Projects</a>
            <a href="/Satyam_Chhabra_Resume.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-outline" download>Download CV</a>
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <h3 className="stat-number">3+</h3>
              <p className="stat-label">Projects</p>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <h3 className="stat-number">3+</h3>
              <p className="stat-label">AI Models</p>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <h3 className="stat-number">15+</h3>
              <p className="stat-label">Technologies</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
