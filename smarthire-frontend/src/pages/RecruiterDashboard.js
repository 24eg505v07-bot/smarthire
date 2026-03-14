import React, { useEffect, useState } from "react";
import API from "../services/api";
import "./RecruiterDashboard.css";

function RecruiterDashboard() {
  const [jobs, setJobs] = useState([]);
  const [applicants, setApplicants] = useState({});
  const [message, setMessage] = useState("");
  const [editingJobId, setEditingJobId] = useState(null);
  const [interviewInputs, setInterviewInputs] = useState({});

  const [jobForm, setJobForm] = useState({
    title: "",
    company: "",
    location: "",
    salary: "",
    description: "",
  });

  useEffect(() => {
    fetchMyJobs();
  }, []);

  const fetchMyJobs = async () => {
    try {
      const res = await API.get("/jobs/my-jobs");
      setJobs(res.data || []);
    } catch (error) {
      setMessage("Failed to load recruiter jobs");
    }
  };

  const handleChange = (e) => {
    setJobForm({
      ...jobForm,
      [e.target.name]: e.target.value,
    });
  };

  const resetForm = () => {
    setJobForm({
      title: "",
      company: "",
      location: "",
      salary: "",
      description: "",
    });
    setEditingJobId(null);
  };

  const saveJob = async (e) => {
    e.preventDefault();

    try {
      if (editingJobId) {
        await API.put(`/jobs/${editingJobId}`, jobForm);
        setMessage("Job updated successfully");
        alert("Job updated successfully");
      } else {
        await API.post("/jobs", jobForm);
        setMessage("Job posted successfully");
        alert("Job posted successfully");
      }

      resetForm();
      fetchMyJobs();
    } catch (error) {
      const msg = error.response?.data?.message || "Failed to save job";
      setMessage(msg);
      alert(msg);
    }
  };

  const startEditJob = (job) => {
    if (job.closed) {
      alert("Closed jobs cannot be edited. Reopen first.");
      return;
    }

    setEditingJobId(job.id);
    setJobForm({
      title: job.title || "",
      company: job.company || "",
      location: job.location || "",
      salary: job.salary || "",
      description: job.description || "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const deleteJob = async (jobId) => {
    try {
      await API.delete(`/jobs/${jobId}`);
      setMessage("Job deleted successfully");
      alert("Job deleted successfully");
      fetchMyJobs();
    } catch (error) {
      const msg = error.response?.data?.message || "Failed to delete job";
      setMessage(msg);
      alert(msg);
    }
  };

  const closeJob = async (jobId) => {
    try {
      const res = await API.put(`/jobs/${jobId}/close`);
      alert(res.data || "Job closed successfully");
      fetchMyJobs();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to close job");
    }
  };

  const reopenJob = async (jobId) => {
    try {
      const res = await API.put(`/jobs/${jobId}/reopen`);
      alert(res.data || "Job reopened successfully");
      fetchMyJobs();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to reopen job");
    }
  };

  const viewApplicants = async (jobId) => {
    try {
      const res = await API.get(`/applications/job/${jobId}`);
      const sortedApplicants = [...(res.data || [])].sort(
        (a, b) => (b.aiMatchPercentage || 0) - (a.aiMatchPercentage || 0)
      );

      setApplicants((prev) => ({
        ...prev,
        [jobId]: sortedApplicants,
      }));
      setMessage("");
    } catch (error) {
      const msg = error.response?.data?.message || "Failed to load applicants";
      setMessage(msg);
      alert(msg);
    }
  };

  const scheduleInterview = async (applicationId, jobId) => {
    const interviewDateTime = interviewInputs[applicationId];

    if (!interviewDateTime) {
      setMessage("Please select interview date and time");
      alert("Please select interview date and time");
      return;
    }

    try {
      const res = await API.put(`/applications/${applicationId}/schedule-interview`, {
        interviewDateTime,
      });

      const msg = res.data?.message || "Interview scheduled successfully";
      setMessage(msg);
      alert(msg);
      await viewApplicants(jobId);
    } catch (error) {
      const msg =
        error.response?.data?.message ||
        error.response?.data?.error ||
        "Failed to schedule interview";
      setMessage(msg);
      alert(msg);
    }
  };

  const rejectApplication = async (applicationId, jobId) => {
    try {
      const res = await API.put(`/applications/${applicationId}/reject`);
      const msg = res.data?.message || "Application rejected successfully";
      setMessage(msg);
      alert(msg);
      await viewApplicants(jobId);
    } catch (error) {
      const msg =
        error.response?.data?.message ||
        error.response?.data?.error ||
        "Failed to reject application";
      setMessage(msg);
      alert(msg);
    }
  };

  const selectApplication = async (applicationId, jobId) => {
    try {
      const res = await API.put(`/applications/${applicationId}/select`);
      const msg = res.data?.message || "Candidate marked as selected";
      setMessage(msg);
      alert(msg);
      await viewApplicants(jobId);
    } catch (error) {
      const msg =
        error.response?.data?.message ||
        error.response?.data?.error ||
        "Failed to select candidate";
      setMessage(msg);
      alert(msg);
    }
  };

  const markNotSelected = async (applicationId, jobId) => {
    try {
      const res = await API.put(`/applications/${applicationId}/not-selected`);
      const msg = res.data?.message || "Candidate marked as not selected";
      setMessage(msg);
      alert(msg);
      await viewApplicants(jobId);
    } catch (error) {
      const msg =
        error.response?.data?.message ||
        error.response?.data?.error ||
        "Failed to update candidate";
      setMessage(msg);
      alert(msg);
    }
  };

  const downloadResume = async (applicationId, fileName) => {
    try {
      const res = await API.get(`/applications/${applicationId}/resume`, {
        responseType: "blob",
      });

      const blob = new Blob([res.data], { type: "application/octet-stream" });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = fileName || "resume.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      alert("Resume downloaded successfully");
    } catch (error) {
      const msg =
        error.response?.data?.message ||
        error.response?.data?.error ||
        "Failed to download resume";
      setMessage(msg);
      alert(msg);
    }
  };

  const statusClass = (status) => {
    switch ((status || "").toUpperCase()) {
      case "INTERVIEW_SCHEDULED":
        return "status-badge status-interview";
      case "REJECTED":
        return "status-badge status-rejected";
      case "SELECTED":
        return "status-badge status-selected";
      case "NOT_SELECTED":
        return "status-badge status-rejected";
      case "PENDING":
        return "status-badge status-pending";
      default:
        return "status-badge status-applied";
    }
  };

  const getAiColor = (score) => {
    const value = score || 0;
    if (value >= 80) return "#16a34a";
    if (value >= 60) return "#ea580c";
    return "#dc2626";
  };

  return (
    <div className="recruiter-page">
      <div className="recruiter-header">
        <h1>Recruiter Dashboard</h1>
        <p>Post, edit, close, reopen jobs and manage applicants easily.</p>
      </div>

      <div className="recruiter-container">
        {message && <p className="recruiter-message">{message}</p>}

        <div className="recruiter-form-card">
          <h2>{editingJobId ? "Edit Job" : "Post New Job"}</h2>

          <form onSubmit={saveJob} className="recruiter-form">
            <input
              type="text"
              name="title"
              placeholder="Job Title"
              value={jobForm.title}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="company"
              placeholder="Company"
              value={jobForm.company}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="location"
              placeholder="Location"
              value={jobForm.location}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="salary"
              placeholder="Salary"
              value={jobForm.salary}
              onChange={handleChange}
              required
            />
            <textarea
              name="description"
              placeholder="Job Description"
              value={jobForm.description}
              onChange={handleChange}
              required
            />

            <div className="job-form-actions">
              <button type="submit">
                {editingJobId ? "Update Job" : "Post Job"}
              </button>
              {editingJobId && (
                <button type="button" className="cancel-btn" onClick={resetForm}>
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        <div className="recruiter-jobs-section">
          <h2>My Posted Jobs</h2>

          {jobs.length === 0 ? (
            <div className="recruiter-empty">No jobs posted yet.</div>
          ) : (
            <div className="recruiter-jobs-grid">
              {jobs.map((job) => (
                <div key={job.id} className="recruiter-job-card">
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "10px", alignItems: "center" }}>
                    <h3>{job.title}</h3>
                    <span className={job.closed ? "status-badge status-rejected" : "status-badge status-selected"}>
                      {job.closed ? "CLOSED" : "OPEN"}
                    </span>
                  </div>

                  <p><strong>Company:</strong> {job.company}</p>
                  <p><strong>Location:</strong> {job.location}</p>
                  <p><strong>Salary:</strong> {job.salary}</p>
                  <p className="recruiter-job-desc">{job.description}</p>

                  <div className="job-card-actions">
                    <button className="edit-btn" onClick={() => startEditJob(job)}>
                      Edit
                    </button>
                    <button className="delete-btn" onClick={() => deleteJob(job.id)}>
                      Delete
                    </button>
                    {!job.closed ? (
                      <button className="reject-btn" onClick={() => closeJob(job.id)}>
                        Close Job
                      </button>
                    ) : (
                      <button className="interview-btn" onClick={() => reopenJob(job.id)}>
                        Reopen Job
                      </button>
                    )}
                    <button
                      className="view-applicants-btn"
                      onClick={() => viewApplicants(job.id)}
                    >
                      View Applicants
                    </button>
                  </div>

                  {applicants[job.id] && (
                    <div className="applicants-box">
                      <h4>Applicants</h4>

                      {applicants[job.id].length === 0 ? (
                        <p>No applicants yet</p>
                      ) : (
                        applicants[job.id].map((app) => (
                          <div key={app.id} className="applicant-card">
                            <div className="applicant-top">
                              <h5>{app.applicantName || "Applicant"}</h5>
                              <span className={statusClass(app.status)}>
                                {app.status || "PENDING"}
                              </span>
                            </div>

                            <div
                              style={{
                                marginTop: "10px",
                                marginBottom: "12px",
                                padding: "12px",
                                borderRadius: "12px",
                                background: "#f8fafc",
                                border: "1px solid #e2e8f0",
                              }}
                            >
                              <p
                                style={{
                                  margin: "0 0 8px 0",
                                  fontWeight: "700",
                                  color: getAiColor(app.aiMatchPercentage),
                                }}
                              >
                                AI Match: {app.aiMatchPercentage || 0}%
                              </p>
                              <p style={{ margin: "6px 0" }}>
                                <strong>Matched Skills:</strong>{" "}
                                {app.aiMatchedSkills || "None"}
                              </p>
                              <p style={{ margin: "6px 0" }}>
                                <strong>Missing Skills:</strong>{" "}
                                {app.aiMissingSkills || "None"}
                              </p>
                              <p style={{ margin: "6px 0" }}>
                                <strong>AI Feedback:</strong>{" "}
                                {app.aiFeedback || "No feedback available"}
                              </p>
                            </div>

                            <p><strong>Email:</strong> {app.applicantEmail || "N/A"}</p>
                            <p><strong>Phone:</strong> {app.phone || "N/A"}</p>
                            <p><strong>Degree:</strong> {app.degree || "N/A"}</p>
                            <p><strong>Specialization:</strong> {app.specialization || "N/A"}</p>
                            <p><strong>College:</strong> {app.college || "N/A"}</p>
                            <p><strong>Skills:</strong> {app.skills || "N/A"}</p>
                            <p><strong>Applied At:</strong> {app.appliedAt || "N/A"}</p>
                            <p>
                              <strong>Interview:</strong>{" "}
                              {app.status === "REJECTED"
                                ? "Not scheduled"
                                : app.interviewDateTime || "Not scheduled"}
                            </p>
                            <p>
                              <strong>Resume:</strong>{" "}
                              {app.resumeFileName || "Not uploaded"}
                            </p>

                            <div className="interview-box">
                              <input
                                type="datetime-local"
                                value={interviewInputs[app.id] || ""}
                                onChange={(e) =>
                                  setInterviewInputs((prev) => ({
                                    ...prev,
                                    [app.id]: e.target.value,
                                  }))
                                }
                              />
                              <button
                                type="button"
                                className="interview-btn"
                                onClick={() => scheduleInterview(app.id, job.id)}
                              >
                                Schedule
                              </button>

                              <button
                                type="button"
                                className="reject-btn"
                                onClick={() => rejectApplication(app.id, job.id)}
                              >
                                Reject
                              </button>

                              <button
                                type="button"
                                className="interview-btn"
                                onClick={() => selectApplication(app.id, job.id)}
                              >
                                Select
                              </button>

                              <button
                                type="button"
                                className="edit-btn"
                                onClick={() => markNotSelected(app.id, job.id)}
                              >
                                Not Selected
                              </button>
                            </div>

                            {app.resumeFileName && (
                              <button
                                type="button"
                                className="download-btn"
                                onClick={() => downloadResume(app.id, app.resumeFileName)}
                              >
                                Download Resume
                              </button>
                            )}
                          </div>
                        ))
                      )}
                    </div>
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

export default RecruiterDashboard;