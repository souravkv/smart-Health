import { useState } from "react";
import { loginUser } from "../utils/localStorage";
import { useNavigate } from "react-router-dom";
import "../styles/auth.css";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    const user = loginUser(username, password);
    if (user) {
      localStorage.setItem("currentUser", JSON.stringify(user));
      navigate("/dashboard");
    } else {
      alert("Invalid login details");
    }
  };

  return (
    <div className="page-shell">
      <div className="auth-page">
        <section className="auth-panel glass-panel">
          <div className="auth-panel__content">
            <p className="eyebrow">Population health</p>
            <h1 style={{ fontSize: "38px", lineHeight: 1.2, marginBottom: "16px" }}>
              Real-time visibility into outbreaks
            </h1>
            <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "16px" }}>
              Smart Health transforms community symptom reports into clear, actionable
              intelligence so field teams can respond faster.
            </p>

            <div className="auth-panel__kpi">
              <div className="stat">
                <p className="eyebrow" style={{ color: "rgba(255,255,255,0.65)" }}>
                  Villages onboarded
                </p>
                <h4>48</h4>
              </div>
              <div className="stat" style={{ animationDelay: "1s" }}>
                <p className="eyebrow" style={{ color: "rgba(255,255,255,0.65)" }}>
                  Reports this week
                </p>
                <h4>1,203</h4>
              </div>
            </div>
          </div>
        </section>

        <section className="auth-card">
          <p className="eyebrow">Welcome back</p>
          <h2>Log in to Smart Health</h2>
          <p>Monitor trends, triage cases, and coordinate responses in minutes.</p>

          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              type="text"
              placeholder="e.g. field.agent@smarthealth"
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="auth-actions">
            <button className="btn btn-primary" onClick={handleLogin}>
              Access dashboard
            </button>
            <button className="btn btn-outline" onClick={() => navigate("/dashboard")}>
              Try demo mode
            </button>
          </div>

          <div className="auth-footer">
            Don&apos;t have an account?{" "}
            <button type="button" onClick={() => navigate("/signup")}>
              Create one
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
