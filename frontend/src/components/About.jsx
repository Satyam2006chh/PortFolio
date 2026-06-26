import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="section bg-secondary">
      <div className="container">
        <h2 className="section-title"><span>|</span> ABOUT ME</h2>
        
        <div className="about-content">
          <div className="about-text">
            <p>
              I am an AI Software Engineer focusing on the GenAI engineering and AI-powered software development field. 
              As an Agentic AI Developer, I specialize in building intelligent applications leveraging Large Language Models (LLMs), 
              Retrieval-Augmented Generation (RAG), and multi-agent systems to solve complex real-world problems.
            </p>
            <p>
              Currently, I am in my 5th semester pursuing a Bachelor of Technology (B.Tech) in Computer Science Engineering 
              (Artificial Intelligence) at Chitkara University, Rajpura, maintaining a CGPA of 9.19/10. I am based in 
              Saharanpur, Uttar Pradesh.
            </p>
          </div>
          
          <div className="about-details">
            <div className="detail-card">
              <h3>Education</h3>
              <div className="education-item">
                <h4>Chitkara University, Rajpura</h4>
                <p>B.Tech CSE (AI & ML) • 5th Semester</p>
                <p className="highlight">CGPA: 9.19/10</p>
              </div>
              <div className="education-item mt-3">
                <h4>St. Mary's Academy, Saharanpur</h4>
                <p>Class XII (PCM)</p>
                <p className="highlight">83.8%</p>
              </div>
            </div>
            
            <div className="detail-card">
              <h3>Certifications</h3>
              <ul className="cert-list">
                <li>Microsoft Azure AZ-900 – Cloud Fundamentals</li>
                <li>Microsoft Azure AI-900 – Artificial Intelligence Fundamentals</li>
                <li>Microsoft Azure DP-900 – Data Fundamentals</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
