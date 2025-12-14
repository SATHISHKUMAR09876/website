// Header.js
import React, { useState } from "react";
import { useNavigate, Outlet } from "react-router-dom";
import "./Header.css";

const MainWebsite = () => {
  const [activeSection, setActiveSection] = useState("home");
  const navigate = useNavigate();

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const goToAboutPage = () => navigate("/about");
  const goToContactPage = () => navigate("/contact");
  const goToServicePage = () => navigate("/services");

  return (
    <div className="main-website">
      {/* Header Section */}
      <header className="header">
        <div className="company-details">
          <div className="logo">
            <h2>TechCorp</h2>
          </div>
          <div className="company-info">
            <p>Innovative Solutions Since 2010</p>
            <p>contact@techcorp.com | +1-234-567-8900</p>
          </div>
        </div>

      </header>

      {/* Home Section */}
      <section id="home" className="section home-section">
        <div className="hero-content">
          <h1>Welcome to TechCorp</h1>
          <p>Leading the future of technology solutions</p>
          <button className="cta-button" onClick={goToAboutPage}>
            Learn More About Us
          </button>
        </div>
      </section>

      {/* Contact details, office details, what we do, services etc. */}
      
      {/* Paste here all the remaining JSX you already have
          (contact-details, office details, what-we-do-section,
           our-services, cards, images, etc.) exactly as in your file */}

      {/* At the very end, render child pages */}
      <Outlet />
    </div>
  );
};

export default MainWebsite;