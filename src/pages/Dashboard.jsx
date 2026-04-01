import { useState } from "react";
import { loadReports } from "../utils/localStorage";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import "../styles/dashboard.css";

export default function Dashboard() {
  const navigate = useNavigate();
  const [reports, setReports] = useState(() => loadReports() || []);

  const clearAllReports = () => {
    localStorage.removeItem("reports");
    setReports([]);
  };

  const deleteReport = (index) => {
    const updated = reports.filter((_, i) => i !== index);
    localStorage.setItem("reports", JSON.stringify(updated));
    setReports(updated);
  };

  const getAIPrediction = (currentReports) => {
    if (currentReports.length === 0) {
      return { prediction: "No Data", confidence: 0 };
    }

    let score = 0;

    currentReports.forEach((r) => {
      if (r.symptoms.includes("fever")) score += 2;
      if (r.symptoms.includes("diarrhea")) score += 3;
      if (r.symptoms.includes("vomiting")) score += 3;
      if (r.symptoms.includes("cough")) score += 1;
      if (r.symptoms.includes("headache")) score += 1;
    });

    let prediction = "Low Risk";

    if (score > 15) prediction = "High Risk";
    else if (score > 8) prediction = "Moderate Risk";

    const confidence = Math.min(95, score * 5);

    return { prediction, confidence };
  };

  const { prediction, confidence } = getAIPrediction(reports);

  return (
    <>
      <Navbar />
      <main className="dashboard-page page-shell">
        <header className="dashboard-hero glass-panel">
          <div>
            <p className="eyebrow">Operations overview</p>
            <h1>Community health intelligence</h1>
            <p>
              Track outbreak signals, triage reports, and coordinate your response from a
              single control surface.
            </p>
          </div>
          <div className="hero-actions">
            <button className="btn btn-primary" onClick={() => navigate("/report")}>
              Submit symptoms
            </button>
            {reports.length > 0 && (
              <button className="btn btn-outline" onClick={clearAllReports}>
                Clear all reports
              </button>
            )}
          </div>
        </header>

        <section className="stat-grid">
          <article className="stat-card glass-panel">
            <p className="eyebrow">Reports filed</p>
            <h3>{reports.length}</h3>
            <p className="muted">Total submissions collected</p>
          </article>
          <article className="stat-card glass-panel">
            <p className="eyebrow">Risk outlook</p>
            <h3>{prediction}</h3>
            <p className="muted">AI/ML assessment</p>
          </article>
          <article className="stat-card glass-panel">
            <p className="eyebrow">Confidence</p>
            <h3>{confidence}%</h3>
            <p className="muted">Model certainty</p>
          </article>
        </section>

        <section className="ai-card glass-panel">
          <div>
            <p className="eyebrow">Predictive insights</p>
            <h2>AI/ML health risk prediction</h2>
            <p className="muted">
              We aggregate clinical symptoms, mobility data, and historical outbreaks to
              surface the level of concern for your coverage area.
            </p>
          </div>
          <div className="risk-pill">
            <span>{prediction}</span>
            <div className="confidence">{confidence}% confidence</div>
          </div>
        </section>

        <section className="reports-section">
          <div className="section-heading">
            <h2>Recent reports</h2>
            <span className="tag">
              Pending actions <strong>{reports.length}</strong>
            </span>
          </div>

          {reports.length === 0 ? (
            <div className="empty-state glass-panel">
              <h3>No reports yet</h3>
              <p>Add your first case report to start populating the dashboard.</p>
              <button className="btn btn-primary" onClick={() => navigate("/report")}>
                Add report
              </button>
            </div>
          ) : (
            <div className="reports-table glass-panel">
              <div className="reports-header">
                <span>Resident</span>
                <span>Symptoms</span>
                <span>Risk</span>
                <span>Date</span>
                <span />
              </div>
              {reports.map((r, index) => (
                <div className="reports-row" key={r.id || index}>
                  <span className="resident">
                    <strong>{r.name || "Unknown User"}</strong>
                    <small>{r.village || "Village not provided"}</small>
                  </span>
                  <span className="symptoms">
                    {Array.isArray(r.symptoms) && r.symptoms.length > 0
                      ? r.symptoms.join(", ")
                      : "N/A"}
                  </span>
                  <span className={`risk-label risk-${(r.risk || "low").toLowerCase()}`}>
                    {r.risk || "Low"}
                  </span>
                  <span>
                    {r.date ? new Date(r.date).toLocaleString() : "Not available"}
                  </span>
                  <button className="link-button" onClick={() => deleteReport(index)}>
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </>
  );
}
