import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const name = localStorage.getItem("name");
  const role = (localStorage.getItem("role") || "").replace("ROLE_", "").toUpperCase();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <Link to="/">SmartHire</Link>
      </div>

      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/jobs">Jobs</Link>

        {token && role === "RECRUITER" && (
          <Link to="/recruiter-dashboard">Recruiter Dashboard</Link>
        )}

        {token && role === "JOBSEEKER" && (
          <Link to="/jobseeker-dashboard">Job Seeker Dashboard</Link>
        )}

        {token && role === "ADMIN" && (
          <Link to="/admin-dashboard">Admin Panel</Link>
        )}

        {token && <Link to="/profile">Profile</Link>}

        {!token && <Link to="/login">Login</Link>}
        {!token && <Link to="/register">Register</Link>}

        {token && (
          <div className="navbar-user">
            <span>Hi, {name}</span>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;