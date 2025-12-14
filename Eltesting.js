// ELTesting.js
import React from "react";
import "./Eltesting.css";

const ELTesting = () => {
  return (
    <main className="el-page">
      {/* Hero / Overview */}
      <section className="el-hero">
        <div className="el-hero-image">
          <img src="/images/el-hero.jpg" alt="EL Testing overview" />
        </div>
        <div className="el-hero-content">
          <h1>EL Testing</h1>
          <p className="el-hero-subtitle">
            High–resolution electroluminescence imaging for solar modules, enabling
            early detection of cracks, cell defects and hidden damage.
          </p>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="el-section el-benefits">
        <h2>Key Benefits</h2>
        <div className="el-benefit-grid">
          <div className="el-card">
            <h3>Early Fault Detection</h3>
            <p>
              Identify cracks, broken cells and solder issues before they become
              major performance or safety problems.
            </p>
          </div>
          <div className="el-card">
            <h3>Module Integrity Verification</h3>
            <p>
              Validate module quality after installation or maintenance to ensure
              long‑term reliability.
            </p>
          </div>
          <div className="el-card">
            <h3>Performance Optimization</h3>
            <p>
              Pinpoint under‑performing modules and strings so you can prioritize
              repairs and improve yield.
            </p>
          </div>
          <div className="el-card">
            <h3>Standards Compliance</h3>
            <p>
              Support compliance with project and warranty requirements through
              documented test results.
            </p>
          </div>
        </div>
      </section>

      {/* End‑to‑End Workflow */}
      <section className="el-section el-workflow">
        <h2>End‑to‑End Workflow</h2>
        <div className="el-workflow-layout">
          <ol className="el-workflow-steps">
            <li>
              <h4>Pre‑Test Planning</h4>
              <p>
                Review site layout, define objectives and finalize the test scope
                with your project team.
              </p>
            </li>
            <li>
              <h4>Controlled Imaging Setup</h4>
              <p>
                Configure EL imaging equipment, power conditions and camera
                parameters for the array.
              </p>
            </li>
            <li>
              <h4>Data Acquisition</h4>
              <p>
                Capture high‑resolution EL images of modules under controlled
                operating conditions.
              </p>
            </li>
            <li>
              <h4>Advanced Defect Analysis</h4>
              <p>
                Classify and quantify defects such as micro‑cracks, broken cells
                and interconnection faults.
              </p>
            </li>
            <li>
              <h4>Reporting & Insights</h4>
              <p>
                Deliver actionable reports with defect maps, severity assessment
                and maintenance recommendations.
              </p>
            </li>
          </ol>

          <div className="el-workflow-image">
            <img src="/images/el-workflow.jpg" alt="EL testing workflow" />
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section className="el-section el-deliverables">
        <h2>Deliverables</h2>
        <div className="el-deliverable-grid">
          <div className="el-card">
            <h3>High‑Resolution EL Images</h3>
            <p>Module‑level images highlighting cracks, cell damage and other anomalies.</p>
          </div>
          <div className="el-card">
            <h3>Defect Classification</h3>
            <p>Structured categorization of defects with severity levels and counts.</p>
          </div>
          <div className="el-card">
            <h3>Module‑Level Analysis</h3>
            <p>Per‑module summaries to support warranty claims and replacement planning.</p>
          </div>
          <div className="el-card">
            <h3>Array‑Level Insights</h3>
            <p>String and array performance insights for O&amp;M strategy and optimization.</p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ELTesting;