// TransmissionLine.js
import React from "react";
import "./TransmissionLine.css";

const TransmissionLine = () => {
  return (
    <main className="tl-page">
      {/* Hero / Overview */}
      <section className="tl-hero">
        <div className="tl-hero-header">
          <h1>Transmission Line Inspection</h1>
          <p className="tl-hero-subtitle">
            In‑depth component‑ and span‑level assessments to enhance transmission
            reliability and safety.
          </p>
        </div>
      </section>

      <section className="tl-overview">
        <div className="tl-overview-image">
          <img src="/images/tl-hero.jpg" alt="Transmission line inspection" />
        </div>
        <div className="tl-overview-text">
          <h2>Overview</h2>
          <p>
            Our transmission line inspection service combines high‑resolution
            imaging, thermal diagnostics and AI‑assisted analysis to detect
            defects early and reduce outage risk.
          </p>
          <p>
            From insulators and fittings to conductors and right‑of‑way assets,
            the entire span is evaluated to support safe, reliable and
            cost‑effective grid operation.
          </p>
        </div>
      </section>

      {/* Component‑Level Assessment */}
      <section className="tl-section">
        <h2>Component‑Level Assessment</h2>
        <div className="tl-card-grid">
          <div className="tl-card">
            <h3>Thermal Defect Detection</h3>
            <p>
              Identify hotspots on connectors, clamps and conductors that indicate
              abnormal heating or potential failure.
            </p>
          </div>
          <div className="tl-card">
            <h3>Visual Condition Survey</h3>
            <p>
              Capture detailed imagery of insulators, hardware and structures to
              spot cracks, corrosion and broken components.
            </p>
          </div>
          <div className="tl-card">
            <h3>Automated Fault Classification</h3>
            <p>
              Use analytics to categorize issues by severity and type, helping you
              prioritize maintenance actions.
            </p>
          </div>
          <div className="tl-card">
            <h3>Actionable Recommendations</h3>
            <p>
              Receive clear guidance on repair urgency, access requirements and
              suggested interventions for each defect.
            </p>
          </div>
        </div>
      </section>

      {/* Span‑Level Assessment */}
      <section className="tl-section">
        <h2>Span‑Level Assessment</h2>
        <div className="tl-card-grid">
          <div className="tl-card">
            <h3>Vegetation & Encroachment Monitoring</h3>
            <p>
              Evaluate clearance to nearby vegetation, buildings and terrain to
              maintain safety margins and compliance.
            </p>
          </div>
          <div className="tl-card">
            <h3>Obstacle or Foreign‑Object Detection</h3>
            <p>
              Detect objects, loose materials and right‑of‑way violations that
              could impact line integrity or public safety.
            </p>
          </div>
          <div className="tl-card">
            <h3>EGL / Sagged Profile Mapping</h3>
            <p>
              Map conductor profile and span geometry to identify abnormal sag or
              clearance violations under real conditions.
            </p>
          </div>
          <div className="tl-card">
            <h3>Automated Reporting</h3>
            <p>
              Consolidate findings into structured span‑level reports, making it
              easy to track risk and plan corridor maintenance.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default TransmissionLine;