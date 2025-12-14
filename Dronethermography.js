// src/Dronethermography.jsx
import React from "react";
import "./Dronethermography.css";

const DroneThermography = () => {
  return (
    <main className="dt-page">
      {/* Hero */}
      <section className="dt-hero">
        <div className="dt-hero-inner">
          <h1>Drone Thermography</h1>
          <p>
            Rapid, precise thermal inspections of large-scale PV arrays for
            anomaly detection and performance optimization.
          </p>
        </div>
      </section>

      {/* Overview */}
      <section className="dt-overview">
        <div className="dt-overview-image">
          <img src="/images.drone.jpg" alt="Thermal view of solar panels" />
        </div>
        <div className="dt-overview-text">
          <h2>Overview</h2>
          <p>
            Drone thermography combines high-resolution RGB and thermal
            imaging to quickly scan solar plants and critical assets. It helps
            you detect hotspots, string failures and installation issues long
            before they cause major energy loss or safety incidents.
          </p>
          <p>
            Using automated flight paths and standardized inspection
            protocols, each flight delivers consistent, repeatable data that
            can be compared across time and sites.
          </p>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="dt-section">
        <h2>Key Benefits</h2>
        <div className="dt-benefits-grid">
          <article className="dt-card">
            <h3>Precise Fault Mapping</h3>
            <p>
              Pinpoint defective modules, strings and combiner boxes with
              geo-referenced thermal and visual data.
            </p>
          </article>
          <article className="dt-card">
            <h3>Comprehensive Coverage</h3>
            <p>
              Capture every row and block, even in large or hard-to-access
              plants, without shutting down operations.
            </p>
          </article>
          <article className="dt-card">
            <h3>Safety &amp; Efficiency</h3>
            <p>
              Minimize manual walk-throughs and work at height while
              completing inspections in a fraction of the time.
            </p>
          </article>
          <article className="dt-card">
            <h3>Data-Driven Maintenance</h3>
            <p>
              Prioritize repairs and cleaning based on quantified energy
              loss and defect severity.
            </p>
          </article>
          <article className="dt-card">
            <h3>Standards-Driven Accuracy</h3>
            <p>
              Inspections aligned with international solar thermography
              guidelines and OEM best practices.
            </p>
          </article>
          <article className="dt-card">
            <h3>Rapid Turnaround</h3>
            <p>
              From flight to actionable report in days, not weeks, enabling
              quick decision-making.
            </p>
          </article>
        </div>
      </section>

      {/* Our Process */}
      <section className="dt-section">
        <h2>Our Process</h2>
        <div className="dt-process">
          <ol className="dt-process-steps">
            <li>
              <strong>Site Assessment</strong>
              <p>
                Understand plant layout, constraints and inspection objectives
                to design the optimal flight plan.
              </p>
            </li>
            <li>
              <strong>Thermal Capture</strong>
              <p>
                Fly calibrated drones with dual sensors to collect aligned
                RGB and thermal imagery.
              </p>
            </li>
            <li>
              <strong>Data Analysis</strong>
              <p>
                Process images with analytics to classify hotspots and map
                defects to exact module locations.
              </p>
            </li>
            <li>
              <strong>Quality Assurance</strong>
              <p>
                Review findings with senior engineers before releasing the
                final report.
              </p>
            </li>
          </ol>
          <div className="dt-process-image">
            <img src="/drone inspection.jpeg" alt="Drone inspection process" />
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section className="dt-section">
        <h2>Deliverables</h2>
        <div className="dt-deliverables-grid">
          <article className="dt-card">
            <h3>Audit-Ready PDF</h3>
            <p>
              Detailed findings, defect categories, severity and recommended
              actions.
            </p>
          </article>
          <article className="dt-card">
            <h3>Digital Maps</h3>
            <p>
              String and module-level defect maps for quick field navigation.
            </p>
          </article>
          <article className="dt-card">
            <h3>Prioritized Action List</h3>
            <p>
              Sorted worklist to help O&amp;M teams focus on the highest
              impact tasks first.
            </p>
          </article>
          <article className="dt-card">
            <h3>Data Export</h3>
            <p>
              Structured data ready to integrate with asset management or
              performance platforms.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
};

export default DroneThermography;