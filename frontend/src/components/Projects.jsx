import React from 'react';
import { Github, ExternalLink } from 'lucide-react';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      title: 'NavYatra AI',
      subtitle: 'Multi-Agent Travel Intelligence System',
      description: 'Developed a multi-agent AI system using LangGraph that converts natural language queries into complete travel plans including flights, hotels, weather insights, and day-wise itineraries. Designed parallel agent architecture with real-time API integration.',
      tags: ['Python', 'LangGraph', 'LangChain', 'Cerebras LLM', 'FastAPI', 'Streamlit', 'SQLite'],
      github: 'https://github.com/Satyam2006chh'
    },
    {
      title: 'KisaanVaani',
      subtitle: 'AI Voice Assistant for Farmers',
      description: 'Built a multilingual voice-first AI assistant enabling farmers to access real-time weather forecasts, mandi prices, government schemes, and crop guidance across 11+ regional languages using natural speech interaction. Implemented AI-powered crop disease detection.',
      tags: ['FastAPI', 'LangGraph', 'Sarvam AI', 'Gemini Flash', 'React', 'Supabase'],
      github: 'https://github.com/Satyam2006chh'
    },
    {
      title: 'WorkNest',
      subtitle: 'Full Stack Employee Management System',
      description: 'Developed a full-stack employee management system with role-based access, supporting attendance tracking, leave management, payslip generation, and internal communication. Built scalable backend architecture using FastAPI with JWT authentication.',
      tags: ['React', 'FastAPI', 'MongoDB Atlas', 'Tailwind CSS', 'Vite', 'APScheduler'],
      github: 'https://github.com/Satyam2006chh'
    }
  ];

  return (
    <section id="projects" className="section bg-primary">
      <div className="container">
        <div className="section-header">
          <p className="section-subtitle">PORTFOLIO</p>
          <h2 className="section-title">Selected <span>works</span></h2>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <h4 className="project-subtitle">{project.subtitle}</h4>
                <p className="project-description">{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag, tIndex) => (
                    <span key={tIndex} className="project-tag">{tag}</span>
                  ))}
                </div>
              </div>
              <div className="project-links">
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link" aria-label="GitHub">
                  <Github size={20} />
                </a>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <h3 style={{ marginBottom: '1rem', fontWeight: '600', color: 'var(--text-primary)' }}>And many more...</h3>
          <p style={{ color: 'var(--text-secondary)' }}>
            For more projects, explore my {' '}
            <a href="https://github.com/Satyam2006chh" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)', textDecoration: 'none', fontWeight: 'bold' }}>GitHub</a>
            {' '}and{' '}
            <a href="https://www.linkedin.com/in/satyam-chhabra-031083332/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)', textDecoration: 'none', fontWeight: 'bold' }}>LinkedIn</a>.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Projects;
