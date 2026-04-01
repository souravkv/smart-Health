import { NavLink, useNavigate } from "react-router-dom";
import { logout } from "../utils/localStorage";
import logo from "../assets/logo.svg";
import "./Navbar.css";

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const linkClass = ({ isActive }) => (isActive ? "active" : undefined);

  return (
    <nav className="navbar">
      <div className="navbar__glow" />
      <div className="navbar__inner">
        <div className="nav-brand">
          <img src={logo} alt="Smart Health logo" className="brand-logo" />
          <div>
            <p className="eyebrow" style={{ marginBottom: 4, color: "var(--slate-500)" }}>
              Smart Health
            </p>
            <h2 className="nav-title">Command Center</h2>
          </div>
        </div>

        <ul className="nav-links">
          <li>
            <NavLink to="/dashboard" className={linkClass}>
              Dashboard
            </NavLink>
          </li>
          <li>
            <NavLink to="/report" className={linkClass}>
              Submit Symptoms
            </NavLink>
          </li>
          <li>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}
