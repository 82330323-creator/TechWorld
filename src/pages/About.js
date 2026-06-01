import React from 'react';
import '../styles/About.css';

const About = () => {
  return (
    <div className="about-container">
      <div className="about-grid">
        <div className="about-text-section">
          <h1 className="about-title">About Us</h1>
          <p className="about-text">
            We provide high-quality tech tutorials, engineering insights, and modern coding practices to help you scale your skills. Our mission is to make developer resources universally accessible and practical.
          </p>
        </div>
        <div className="about-image-section">
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80"
            alt="Our Workspace Team"
            className="about-image"
          />
        </div>
      </div>
    </div>
  );
}

export default About;