import React from "react";
import "./Services.css";
import { Link } from "react-router-dom";

function Services() {
  const servicesData = [
    {
      title: "Drone Thermography",
      subtitle: "Aerial infrared inspections",
      description:
        "High-resolution drone thermography to detect hot spots, insulation failures and faults in solar plants, buildings and industrial assets.",
      to: "/services/drone-thermography",
      image : "/images.drone.jpg"
    },
    {
      title: "EL Testing",
      subtitle: "Electroluminescence for solar",
      description:"Detailed EL testing of PV modules to identify micro-cracks, cell defects and degradation before and after installation.",
      to: "/services/el-testing",
      image : "/download.el testing.jpg"

    },
    {
      title: "Transmission Line Inspection",
      subtitle: "Grid reliability & safety",
      description:
        "Remote inspection of transmission lines, towers and fittings to spot corrosion, clearance issues and mechanical damage early.",
      to: "/services/transmission-line",
        image : "/download.jpg"
    },
  ];
  return (
    <section id="services" className="section services-section">
      <h2>Our Specialized Services</h2>
      <p className="services-intro">
        Advanced inspection and testing solutions for modern energy and infrastructure projects.
      </p>

      <div className="services-cards">
        {servicesData.map((service) => (
          <Link
            key={service.title}
            to={service.to}
            className="service-item link-card"
          >
            <img
            src={service.image}
            ></img>


            <h3>{service.title}</h3>
            <span className="service-subtitle">{service.subtitle}</span>
            <p>{service.description}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default Services;