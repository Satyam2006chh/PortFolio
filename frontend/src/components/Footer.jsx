import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="footer">
      <div className="container">
        <p>Designed & built by Satyam Chhabra &copy; {currentYear}</p>
      </div>
    </footer>
  );
};

export default Footer;
