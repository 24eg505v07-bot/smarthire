import React, { useEffect, useMemo, useState } from "react";
import API from "../services/api";
import "./JobSeekerDashboard.css";

function JobSeekerDashboard() {
  const [appliedJobs, setAppliedJobs] = useState([]);
  const [message, setMessage] = useState("");
  const [activeTab, setActiveTab] = useState("UNDER_PROCESS");

  useEffect(() => {
    fetchMyApplications();
  }, []);

  const fetchMyApplications = async () => {
    try {
      const res = await API.get("/applications/my");
      setAppliedJobs(res.data || []);
      setMessage("");
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          error.response?.data?.error ||
          "Failed to load applied jobs"
      );
      setAppliedJobs([]);
    }
  };

  const underProcessJobs = useMemo(() => {
    return appliedJobs.filter(
      (app) => (app.status || "").toUpperCase() !== "REJECTED"
    );
  }, [appliedJobs]);

  const rejectedJobs = useMemo(() => {
    return appliedJobs.filter(
      (app) => (app.status || "").toUpperCase() === "REJECTED"
    );
  }, [appliedJobs]);

  const visibleJobs =
    activeTab === "REJECTED" ? rejectedJobs : underProcessJobs;

  return (
    <div className="jobseeker-page">
      <div className="jobseeker-header">
        <h1>Job Seeker Dashboard</h1>
        <p>View your active and rejected job applications.</p>
      </div>

      <div className="jobseeker-container">
        {message && <p className="jobseeker-message">{message}</p>}

        <div className="applied-section">
          <div className="dashboard-top-row">
            <h2>My Applications</h2>

            <div className="dashboard-tabs">
              <button
                type="button"
                className={`dashboard-tab-btn ${
                  activeTab === "UNDER_PROCESS" ? "active-tab" : ""
                }`}
                onClick={() => setActiveTab("UNDER_PROCESS")}
              >
                Under Process ({underProcessJobs.length})
              </button>

              <button
                type="button"
                className={`dashboard-tab-btn ${
                  activeTab === "REJECTED" ? "active-tab" : ""
                }`}
                onClick={() => setActiveTab("REJECTED")}
              >
                Rejected ({rejectedJobs.length})
              </button>
            </div>
          </div>

          {visibleJobs.length === 0 ? (
            <div className="jobseeker-empty">
              {activeTab === "UNDER_PROCESS"
                ? "No under process applications found."
                : "No rejected applications found."}
            </div>
          ) : (
            <div className="applied-grid">
              {visibleJobs.map((app) => (
                <div key={app.id} className="applied-card">
                  <h3>{app.jobTitle || "Job Title"}</h3>
                  <p><strong>Company:</strong> {app.company || "N/A"}</p>
                  <p><strong>Status:</strong> {app.status || "PENDING"}</p>
                  <p><strong>Applied At:</strong> {app.appliedAt || "N/A"}</p>
                  <p><strong>Name:</strong> {app.applicantName || "N/A"}</p>
                  <p><strong>Email:</strong> {app.applicantEmail || "N/A"}</p>
                  <p><strong>Phone:</strong> {app.phone || "N/A"}</p>
                  <p><strong>Date of Birth:</strong> {app.dateOfBirth || "N/A"}</p>
                  <p><strong>Gender:</strong> {app.gender || "N/A"}</p>
                  <p><strong>Degree:</strong> {app.degree || "N/A"}</p>
                  <p><strong>Specialization:</strong> {app.specialization || "N/A"}</p>
                  <p><strong>College:</strong> {app.college || "N/A"}</p>
                  <p><strong>Skills:</strong> {app.skills || "N/A"}</p>
                  <p><strong>Resume:</strong> {app.resumeFileName || "Not uploaded"}</p>

                  {activeTab !== "REJECTED" && (
                    <p>
                      <strong>Interview Date & Time:</strong>{" "}
                      {app.interviewDateTime || "Not scheduled yet"}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default JobSeekerDashboard;