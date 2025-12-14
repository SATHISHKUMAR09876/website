// src/Contact.js
import React from 'react';
import './Contact.css';

const ContactPage = () => {
  return (
    <div className="contact-page">
      <header className="contact-header">
        <div className="contact-title">
          <h1>Contact TechCorp</h1>
          <p>Let us know about your project or question.</p>
        </div>
        <div className="contact-info">
          <p>Email: support@techcorp.com</p>
          <p>Phone: +91 98765 43210</p>
        </div>
      </header>


        <div className="contact-right">
          <h2>Office details</h2>
          <p>Bengaluru, India</p>
          <p>Mon – Fri, 9:00 AM – 6:00 PM IST</p>
        </div>
      
    </div>
  );
};

export default ContactPage;