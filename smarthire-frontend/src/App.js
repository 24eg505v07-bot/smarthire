import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import JobsPage from "./pages/JobsPage";
import RecruiterDashboard from "./pages/RecruiterDashboard";
import JobSeekerDashboard from "./pages/JobSeekerDashboard";
import ApplyJobPage from "./pages/ApplyJobPage";
import ProfilePage from "./pages/ProfilePage";
import AiResumeScreeningPage from "./pages/AiResumeScreeningPage";
import AdminDashboard from "./pages/AdminDashboard";

function normalizeRole(role) {
  if (!role) return "";
  return role.replace("ROLE_", "").toUpperCase();
}

function PrivateRoute({ children, allowedRole }) {
  const token = localStorage.getItem("token");
  const role = normalizeRole(localStorage.getItem("role"));
  const allowed = normalizeRole(allowedRole);

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (allowed && role !== allowed) {
    return <Navigate to="/" replace />;
  }

  return children;
}

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/jobs" element={<JobsPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        <Route
          path="/recruiter-dashboard"
          element={
            <PrivateRoute allowedRole="RECRUITER">
              <RecruiterDashboard />
            </PrivateRoute>
          }
        />

        <Route
          path="/jobseeker-dashboard"
          element={
            <PrivateRoute allowedRole="JOBSEEKER">
              <JobSeekerDashboard />
            </PrivateRoute>
          }
        />

        <Route
          path="/admin-dashboard"
          element={
            <PrivateRoute allowedRole="ADMIN">
              <AdminDashboard />
            </PrivateRoute>
          }
        />

        <Route
          path="/apply-job"
          element={
            <PrivateRoute allowedRole="JOBSEEKER">
              <ApplyJobPage />
            </PrivateRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <PrivateRoute>
              <ProfilePage />
            </PrivateRoute>
          }
        />

        <Route
          path="/ai-resume-screening"
          element={
            <PrivateRoute allowedRole="RECRUITER">
              <AiResumeScreeningPage />
            </PrivateRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;