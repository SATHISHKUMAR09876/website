// AboutPage.jsx - Separate About component
import React from 'react';
import './Aboutpage.css';

const AboutPage = () => {
  return (
    <div className="about-page">
      {/* Header for About Page */}
      <header className="about-header">
        <div className="company-details">
          <div className="logo">
            <h2>TechCorp</h2>
          </div>
          <div className="company-info">
            <p>Innovative Solutions Since 2010</p>
          </div>
        </div>
      </header>

      {/* About Hero Section */}
      <section className="about-hero">
        <div className="hero-content">
          <h1>About TechCorppp</h1>
          <p>Leading technology company with over 15 years of excellence</p>
        </div>
      </section>

      {/* About Content */}
      <section className="about-content">
        <div className="content-wrapper">
          <div className="about-text">
            <h2>Our Story</h2>
            <p>TechCorp is a leading technology company with over 15 years of experience delivering innovative solutions to businesses worldwide. Our team of 200+ experts specializes in web development, AI, and cloud services.</p>
            <p>We believe in pushing the boundaries of what's possible with technology. From startups to Fortune 500 companies, we've helped organizations transform their digital presence and achieve remarkable growth.</p>
          </div>
          
          <div className="stats">
            <div className="stat">
              <h3>500+</h3>
              <p>Projects Completed</p>
            </div>
            <div className="stat">
              <h3>200+</h3>
              <p>Expert Team Members</p>
            </div>
            <div className="stat">
              <h3>98%</h3>
              <p>Client Satisfaction</p>
            </div>
            <div className="stat">
              <h3>15+</h3>
              <p>Years Experience</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Services */}
      <section className="services-section">
        <h2>Our Expertise</h2>
        <div className="services-grid">
          <div className="service-card">
            <h3>Web Development</h3>
            <p>Modern, responsive websites built with React, Node.js, and cutting-edge technologies.</p>
          </div>
          <div className="service-card">
            <h3>AI & Machine Learning</h3>
            <p>Intelligent solutions powered by the latest AI and machine learning algorithms.</p>
          </div>
          <div className="service-card">
            <h3>Cloud Services</h3>
            <p>Scalable cloud infrastructure and DevOps solutions for maximum performance.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;





