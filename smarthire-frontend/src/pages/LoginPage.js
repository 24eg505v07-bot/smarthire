import React, { useState } from "react";
import API from "../services/api";
import { useNavigate, Link } from "react-router-dom";
import "./AuthPage.css";

function LoginPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");

    try {
      const response = await API.post("/auth/login", form);

      const normalizedRole = (response.data.role || "")
        .replace("ROLE_", "")
        .toUpperCase();

      localStorage.setItem("token", response.data.token);
      localStorage.setItem("role", normalizedRole);
      localStorage.setItem("email", response.data.email);
      localStorage.setItem("name", response.data.name);

      if (normalizedRole === "RECRUITER") {
        navigate("/recruiter-dashboard");
      } else {
        navigate("/jobseeker-dashboard");
      }
    } catch (error) {
      setMessage(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="auth-page auth-login-bg">

      <div className="auth-card center-card">
        <h2>Login</h2>

        {message && <p className="auth-error">{message}</p>}

        <form onSubmit={handleSubmit} className="auth-form">

          <input
            type="email"
            name="email"
            placeholder="Enter email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Enter password"
            value={form.password}
            onChange={handleChange}
            required
          />

          <button type="submit" className="auth-btn login-btn">
            Login
          </button>

        </form>

        <p className="auth-text">
          Don't have an account? <Link to="/register">Register</Link>
        </p>

      </div>

    </div>
  );
}

export default LoginPage;