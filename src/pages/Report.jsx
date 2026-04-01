import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { saveReport } from "../utils/localStorage";
import Navbar from "../components/Navbar";
import "../styles/form.css";

async function getMLPrediction(symptoms) {
  try {
    const response = await fetch("http://localhost:8000/predict", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ symptoms }),
    });

    const data = await response.json();
    return data.risk;
  } catch (error) {
    console.error("ML Prediction error:", error);
    return "Low";
  }
}

export default function Report() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [village, setVillage] = useState("");
  const [symptoms, setSymptoms] = useState([]);
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const symptomOptions = ["fever", "diarrhea", "vomiting", "headache", "cough"];

  const toggleSymptom = (s) => {
    setSymptoms((prev) =>
      prev.includes(s) ? prev.filter((item) => item !== s) : [...prev, s]
    );
  };

  const handleSubmit = async () => {
    if (!name || !age || !village) {
      alert("Please fill all required fields");
      return;
    }

    setSubmitting(true);
    const mlRisk = await getMLPrediction(symptoms);

    const report = {
      id: Date.now(),
      name,
      age,
      village,
      symptoms,
      notes,
      risk: mlRisk,
      date: new Date().toISOString(),
    };

    saveReport(report);
    setSubmitting(false);
    alert(`Report submitted! Predicted Risk: ${mlRisk}`);
    navigate("/dashboard");
  };

  return (
    <>
      <Navbar />

      <main className="page-shell report-page">
        <header className="report-hero glass-panel">
          <div>
            <p className="eyebrow">Submit a case</p>
            <h1>Structured symptom intake</h1>
            <p>
              Provide the latest patient information and let Smart Health recommend a risk
              level instantly using ML-powered scoring.
            </p>
          </div>
          <div className="report-hero__badge">
            <span>Live prediction</span>
            <strong>~200ms</strong>
          </div>
        </header>

        <section className="report-form glass-panel">
          <div className="section-heading">
            <h2>Resident details</h2>
            <span className="tag">Required</span>
          </div>

          <div className="form-grid">
            <label className="input-field">
              <span>Full name</span>
              <input
                placeholder="Enter full name"
                onChange={(e) => setName(e.target.value)}
              />
            </label>

            <label className="input-field">
              <span>Age</span>
              <input placeholder="Age" onChange={(e) => setAge(e.target.value)} />
            </label>

            <label className="input-field">
              <span>Village / Ward</span>
              <input
                placeholder="Community or ward"
                onChange={(e) => setVillage(e.target.value)}
              />
            </label>

            <label className="input-field full-width">
              <span>Additional clinical notes</span>
              <textarea
                rows={3}
                placeholder="Optional context for clinicians"
                onChange={(e) => setNotes(e.target.value)}
              />
            </label>
          </div>

          <div className="section-heading" style={{ marginTop: 24 }}>
            <h2>Observed symptoms</h2>
            <span className="tag">Select all that apply</span>
          </div>

          <div className="chip-grid">
            {symptomOptions.map((s) => {
              const active = symptoms.includes(s);
              return (
                <button
                  key={s}
                  type="button"
                  className={`chip ${active ? "chip-active" : ""}`}
                  onClick={() => toggleSymptom(s)}
                >
                  {s}
                </button>
              );
            })}
          </div>

          <footer className="form-footer">
            <p className="muted">
              Submissions trigger an instant AI review and update the dashboard analytics.
            </p>
            <button className="btn btn-primary" onClick={handleSubmit} disabled={submitting}>
              {submitting ? "Submitting..." : "Submit report"}
            </button>
          </footer>
        </section>
      </main>
    </>
  );
}
