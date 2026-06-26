import React, { useState } from 'react';
import { Github, Linkedin, Mail, ExternalLink } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState(null); // null, 'loading', 'success', 'error'

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    
    try {
      const response = await fetch('https://portfolio-7v85.onrender.com/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });
      
      const data = await response.json();
      if (data.status === 'success') {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error("Error sending message:", error);
      setStatus('error');
    }
    
    setTimeout(() => setStatus(null), 5000);
  };

  return (
    <section id="contact" className="section bg-primary">
      <div className="container">
        <div className="section-header">
          <p className="section-subtitle">CONTACT</p>
          <h2 className="section-title">Let's work <span>together</span></h2>
          <p className="contact-subtitle">
            Open to internships, freelance work, and interesting projects.<br/>
            Reach out and let's talk.
          </p>
        </div>

        <div className="contact-content">
          <div className="contact-links">
            <a href="https://github.com/Satyam2006chh" target="_blank" rel="noopener noreferrer" className="contact-card">
              <div className="contact-card-icon">
                <Github size={24} />
              </div>
              <div className="contact-card-info">
                <h3>GitHub</h3>
                <p>@Satyam2006chh</p>
              </div>
              <ExternalLink size={16} className="contact-card-link-icon" />
            </a>
            
            <a href="https://www.linkedin.com/in/satyam-chhabra-031083332/" target="_blank" rel="noopener noreferrer" className="contact-card active">
              <div className="contact-card-icon">
                <Linkedin size={24} />
              </div>
              <div className="contact-card-info">
                <h3>LinkedIn</h3>
                <p>Satyam Chhabra</p>
              </div>
              <ExternalLink size={16} className="contact-card-link-icon" />
            </a>
            
            <a href="mailto:satyamwwe47@gmail.com" className="contact-card">
              <div className="contact-card-icon">
                <Mail size={24} />
              </div>
              <div className="contact-card-info">
                <h3>Email</h3>
                <p>satyamwwe47@gmail.com</p>
              </div>
              <ExternalLink size={16} className="contact-card-link-icon" />
            </a>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <input 
                type="text" 
                name="name"
                placeholder="Full Name" 
                value={formData.name}
                onChange={handleChange}
                required 
                className="form-input"
              />
              <input 
                type="email" 
                name="email"
                placeholder="Email" 
                value={formData.email}
                onChange={handleChange}
                required 
                className="form-input"
              />
            </div>
            <input 
              type="text" 
              name="subject"
              placeholder="Subject" 
              value={formData.subject}
              onChange={handleChange}
              required 
              className="form-input"
            />
            <textarea 
              name="message"
              placeholder="Your message..." 
              value={formData.message}
              onChange={handleChange}
              required 
              className="form-input form-textarea"
              rows="5"
            ></textarea>
            
            <button type="submit" className="btn btn-primary form-submit" disabled={status === 'loading'}>
              {status === 'loading' ? 'Sending...' : 'Send Message'}
            </button>
            
            {status === 'success' && <p className="form-msg success">Message sent successfully!</p>}
            {status === 'error' && <p className="form-msg error">Failed to send message. Please try again later.</p>}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
