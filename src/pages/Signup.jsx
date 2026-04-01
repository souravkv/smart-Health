import { useState } from "react";
import { saveUser } from "../utils/localStorage";
import { useNavigate } from "react-router-dom";
import "../styles/auth.css";

export default function Signup() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Field Officer");
  const navigate = useNavigate();

  const handleSignup = () => {
    saveUser({ username, password, role });
    alert("Signup successful!");
    navigate("/");
  };

  return (
    <div className="page-shell">
      <div className="auth-page">
        <section className="auth-card">
          <p className="eyebrow">Create workspace</p>
          <h2>Join the Smart Health network</h2>
          <p>Provision role-based access for your clinic, NGO, or field team.</p>

          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              type="text"
              placeholder="Choose a username"
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Create a secure password"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="role">Role</label>
            <select id="role" value={role} onChange={(e) => setRole(e.target.value)}>
              <option>Field Officer</option>
              <option>Epidemiologist</option>
              <option>Clinic Lead</option>
            </select>
          </div>

          <div className="auth-actions">
            <button className="btn btn-primary" onClick={handleSignup}>
              Create account
            </button>
            <button className="btn btn-outline" onClick={() => navigate("/")}>
              Back to login
            </button>
          </div>
        </section>

        <section className="auth-panel glass-panel">
          <div className="auth-panel__content">
            <p className="eyebrow" style={{ color: "rgba(255,255,255,0.7)" }}>
              Collaboration tools
            </p>
            <h1 style={{ fontSize: "36px", lineHeight: 1.2, marginBottom: "16px" }}>
              Aligned teams make faster clinical decisions
            </h1>
            <p style={{ color: "rgba(255,255,255,0.85)" }}>
              Bring field data, lab signals, and triage decisions into a single, trusted
              hub for your region.
            </p>

            <div className="auth-panel__kpi">
              <div className="stat">
                <p className="eyebrow" style={{ color: "rgba(255,255,255,0.65)" }}>
                  Avg. response time
                </p>
                <h4>42m</h4>
              </div>
              <div className="stat" style={{ animationDelay: "0.8s" }}>
                <p className="eyebrow" style={{ color: "rgba(255,255,255,0.65)" }}>
                  Regions covered
                </p>
                <h4>6</h4>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
