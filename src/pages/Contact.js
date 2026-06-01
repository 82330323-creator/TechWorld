import React from 'react';
import '../styles/Contact.css'; 

const Contact =() => {
  return (
    <div className="contact-container">
      <h2 className="contact-title">Contact Tech World</h2>
      <p className="contact-subtitle">Have questions, tutorial requests, or feedback? Drop us a message below.</p>
      
      <div className="contact-flex">
        <form className="contact-form">
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input type="text" placeholder="Your Name" className="form-input" />
          </div>
          
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input type="email" placeholder="name@example.com" className="form-input" />
          </div>
          
          <div className="form-group">
            <label className="form-label">Subject</label>
            <input type="text" placeholder="How can we help?" className="form-input" />
          </div>
          
          <div className="form-group">
            <label className="form-label">Message</label>
            <textarea placeholder="Type your message here..." className="form-textarea"></textarea>
          </div>
          
          <button type="submit" className="submit-btn">Send Message</button>
        </form>

        <div className="contact-image-section">
          <img 
            src="https://images.unsplash.com/photo-1534536281715-e28d76689b4d?auto=format&fit=crop&w=600&q=80" 
            alt="Contact Support Team" 
            className="contact-image"
          />
        </div>
      </div>
    </div>
  );
}

export default Contact;