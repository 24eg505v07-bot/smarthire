import React, { useEffect, useState } from "react";
import API from "../services/api";

function RecruiterDashboard() {
  const [formData, setFormData] = useState({
    title: "",
    company: "",
    location: "",
    salary: "",
    description: "",
  });

  const [jobs, setJobs] = useState([]);
  const [message, setMessage] = useState("");
  const [editingJobId, setEditingJobId] = useState(null);

  const [selectedJobId, setSelectedJobId] = useState(null);
  const [applicants, setApplicants] = useState([]);
  const [interviewInputs, setInterviewInputs] = useState({});

  useEffect(() => {
    fetchMyJobs();
  }, []);

  const fetchMyJobs = async () => {
    try {
      const res = await API.get("/jobs/my-jobs");
      setJobs(res.data || []);
    } catch (error) {
      setMessage(error.response?.data || "Failed to load jobs");
    }
  };

  const fetchApplicants = async (jobId) => {
    try {
      const res = await API.get(`/applications/job/${jobId}`);
      setApplicants(res.data || []);
      setSelectedJobId(jobId);
      setMessage("Applicants loaded successfully");
    } catch (error) {
      setApplicants([]);
      setSelectedJobId(null);
      setMessage(error.response?.data || "Failed to load applicants");
    }
  };

  const resetForm = () => {
    setFormData({
      title: "",
      company: "",
      location: "",
      salary: "",
      description: "",
    });
    setEditingJobId(null);
  };

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handlePostOrUpdateJob = async (e) => {
    e.preventDefault();

    try {
      if (editingJobId) {
        await API.put(`/jobs/${editingJobId}`, formData);
        setMessage("Job updated successfully");
      } else {
        await API.post("/jobs", formData);
        setMessage("Job posted successfully");
      }

      resetForm();
      fetchMyJobs();
    } catch (error) {
      setMessage(error.response?.data || "Failed to save job");
    }
  };

  const handleEditJob = (job) => {
    setFormData({
      title: job.title || "",
      company: job.company || "",
      location: job.location || "",
      salary: job.salary || "",
      description: job.description || "",
    });
    setEditingJobId(job.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDeleteJob = async (jobId) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this job?");
    if (!confirmDelete) return;

    try {
      await API.delete(`/jobs/${jobId}`);
      setMessage("Job deleted successfully");
      fetchMyJobs();

      if (selectedJobId === jobId) {
        setSelectedJobId(null);
        setApplicants([]);
      }
    } catch (error) {
      setMessage(error.response?.data || "Failed to delete job");
    }
  };

  const handleShortlist = async (applicationId) => {
    try {
      const res = await API.put(`/applications/${applicationId}/shortlist`);
      setMessage(res.data || "Candidate shortlisted successfully");
      if (selectedJobId) {
        await fetchApplicants(selectedJobId);
      }
    } catch (error) {
      setMessage(error.response?.data || "Failed to shortlist candidate");
    }
  };

  const handleReject = async (applicationId) => {
    try {
      const res = await API.put(`/applications/${applicationId}/reject`);
      setMessage(res.data || "Candidate rejected successfully");
      if (selectedJobId) {
        await fetchApplicants(selectedJobId);
      }
    } catch (error) {
      setMessage(error.response?.data || "Failed to reject candidate");
    }
  };

  const handleScheduleInterview = async (applicationId) => {
    const interviewDateTime = interviewInputs[applicationId];

    if (!interviewDateTime || !interviewDateTime.trim()) {
      setMessage("Please select interview date and time");
      return;
    }

    try {
      const res = await API.put(`/applications/${applicationId}/schedule-interview`, {
        interviewDateTime: interviewDateTime.trim(),
      });

      if (selectedJobId) {
        await fetchApplicants(selectedJobId);
      }

      setInterviewInputs((prev) => ({
        ...prev,
        [applicationId]: "",
      }));

      setMessage(res.data || "Interview scheduled successfully");
    } catch (error) {
      setMessage(error.response?.data || "Failed to schedule interview");
    }
  };

  const handleSelectCandidate = async (applicationId) => {
    try {
      const res = await API.put(`/applications/${applicationId}/select`);
      setMessage(res.data || "Candidate selected successfully");
      if (selectedJobId) {
        await fetchApplicants(selectedJobId);
      }
    } catch (error) {
      setMessage(error.response?.data || "Failed to select candidate");
    }
  };

  const formatDateTime = (value) => {
    if (!value) return "Not scheduled";
    return value.replace("T", " ");
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.mainHeading}>Recruiter Dashboard</h1>

        {message && <p style={styles.message}>{message}</p>}

        <div style={styles.formCard}>
          <h2 style={styles.sectionTitle}>
            {editingJobId ? "Update Job" : "Post a New Job"}
          </h2>

          <form onSubmit={handlePostOrUpdateJob} style={styles.form}>
            <input
              type="text"
              name="title"
              placeholder="Job Title"
              value={formData.title}
              onChange={handleChange}
              required
              style={styles.input}
            />
            <input
              type="text"
              name="company"
              placeholder="Company"
              value={formData.company}
              onChange={handleChange}
              required
              style={styles.input}
            />
            <input
              type="text"
              name="location"
              placeholder="Location"
              value={formData.location}
              onChange={handleChange}
              required
              style={styles.input}
            />
            <input
              type="text"
              name="salary"
              placeholder="Salary"
              value={formData.salary}
              onChange={handleChange}
              required
              style={styles.input}
            />
            <textarea
              name="description"
              placeholder="Job Description"
              value={formData.description}
              onChange={handleChange}
              required
              rows="5"
              style={styles.textarea}
            />
            <div style={styles.formButtons}>
              <button type="submit" style={styles.primaryButton}>
                {editingJobId ? "Update Job" : "Post Job"}
              </button>
              {editingJobId && (
                <button type="button" style={styles.secondaryButton} onClick={resetForm}>
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        <div style={styles.jobsSection}>
          <h2 style={styles.sectionTitle}>My Posted Jobs</h2>

          {jobs.length === 0 ? (
            <p style={styles.emptyText}>No jobs posted yet</p>
          ) : (
            jobs.map((job) => (
              <div key={job.id} style={styles.jobCard}>
                <h3 style={styles.jobTitle}>{job.title}</h3>
                <p><strong>Company:</strong> {job.company}</p>
                <p><strong>Location:</strong> {job.location}</p>
                <p><strong>Salary:</strong> {job.salary}</p>
                <p>{job.description}</p>

                <div style={styles.actionRow}>
                  <button style={styles.editButton} onClick={() => handleEditJob(job)}>
                    Edit
                  </button>
                  <button style={styles.deleteButton} onClick={() => handleDeleteJob(job.id)}>
                    Delete
                  </button>
                  <button style={styles.viewButton} onClick={() => fetchApplicants(job.id)}>
                    View Applicants
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {selectedJobId && (
          <div style={styles.applicantsSection}>
            <h2 style={styles.sectionTitle}>Applicants</h2>

            {applicants.length === 0 ? (
              <p style={styles.emptyText}>No applicants found for this job</p>
            ) : (
              applicants.map((app) => (
                <div key={app.id} style={styles.applicantCard}>
                  <h3 style={styles.applicantName}>{app.name || "Candidate"}</h3>

                  <p><strong>Email:</strong> {app.email || "Not available"}</p>
                  <p><strong>Phone:</strong> {app.phone || "Not available"}</p>
                  <p><strong>Qualification:</strong> {app.qualification || "Not available"}</p>
                  <p><strong>Skills:</strong> {app.skills || "Not available"}</p>
                  <p><strong>Applied At:</strong> {formatDateTime(app.appliedAt)}</p>
                  <p><strong>Resume:</strong> {app.resumePath ? app.resumePath : "Not uploaded"}</p>
                  <p>
                    <strong>Status:</strong>{" "}
                    <span style={getStatusStyle(app.status)}>{app.status}</span>
                  </p>

                  {app.status === "INTERVIEW_SCHEDULED" && (
                    <p>
                      <strong>Interview At:</strong> {formatDateTime(app.interviewDateTime)}
                    </p>
                  )}

                  <div style={styles.applicantActions}>
                    {app.status === "APPLIED" && (
                      <>
                        <button style={styles.shortlistButton} onClick={() => handleShortlist(app.id)}>
                          Shortlist
                        </button>
                        <button style={styles.rejectButton} onClick={() => handleReject(app.id)}>
                          Reject
                        </button>
                      </>
                    )}

                    {app.status === "SHORTLISTED" && (
                      <>
                        <input
                          type="datetime-local"
                          value={interviewInputs[app.id] || ""}
                          onChange={(e) =>
                            setInterviewInputs((prev) => ({
                              ...prev,
                              [app.id]: e.target.value,
                            }))
                          }
                          style={styles.datetimeInput}
                        />
                        <button style={styles.scheduleButton} onClick={() => handleScheduleInterview(app.id)}>
                          Schedule Interview
                        </button>
                        <button style={styles.rejectButton} onClick={() => handleReject(app.id)}>
                          Reject
                        </button>
                      </>
                    )}

                    {app.status === "INTERVIEW_SCHEDULED" && (
                      <>
                        <button style={styles.selectButton} onClick={() => handleSelectCandidate(app.id)}>
                          Select
                        </button>
                        <button style={styles.rejectButton} onClick={() => handleReject(app.id)}>
                          Reject
                        </button>
                      </>
                    )}

                    {(app.status === "SELECTED" || app.status === "REJECTED") && (
                      <p style={styles.finalText}>Final Status: {app.status}</p>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}

const getStatusStyle = (status) => {
  const base = {
    padding: "6px 12px",
    borderRadius: "999px",
    fontSize: "13px",
    fontWeight: "700",
    display: "inline-block",
  };

  if (status === "APPLIED") return { ...base, background: "#dbeafe", color: "#1d4ed8" };
  if (status === "SHORTLISTED") return { ...base, background: "#fef3c7", color: "#b45309" };
  if (status === "INTERVIEW_SCHEDULED") return { ...base, background: "#ede9fe", color: "#6d28d9" };
  if (status === "SELECTED") return { ...base, background: "#dcfce7", color: "#15803d" };
  if (status === "REJECTED") return { ...base, background: "#fee2e2", color: "#b91c1c" };

  return base;
};

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #eff6ff, #f5f3ff, #fff1f2)",
    padding: "30px 15px",
  },
  container: {
    maxWidth: "1100px",
    margin: "0 auto",
  },
  mainHeading: {
    textAlign: "center",
    marginBottom: "20px",
    color: "#0f172a",
  },
  message: {
    textAlign: "center",
    marginBottom: "20px",
    fontWeight: "600",
    color: "#334155",
  },
  formCard: {
    background: "#ffffff",
    padding: "25px",
    borderRadius: "20px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
    marginBottom: "30px",
  },
  sectionTitle: {
    marginBottom: "16px",
    color: "#1e293b",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "14px",
  },
  input: {
    padding: "12px",
    borderRadius: "12px",
    border: "1px solid #cbd5e1",
    fontSize: "15px",
  },
  textarea: {
    padding: "12px",
    borderRadius: "12px",
    border: "1px solid #cbd5e1",
    fontSize: "15px",
    resize: "vertical",
  },
  formButtons: {
    display: "flex",
    gap: "12px",
    flexWrap: "wrap",
  },
  primaryButton: {
    padding: "12px 18px",
    border: "none",
    borderRadius: "12px",
    background: "linear-gradient(90deg, #2563eb, #7c3aed)",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "700",
  },
  secondaryButton: {
    padding: "12px 18px",
    border: "none",
    borderRadius: "12px",
    background: "#e2e8f0",
    color: "#0f172a",
    cursor: "pointer",
    fontWeight: "700",
  },
  jobsSection: {
    marginTop: "20px",
  },
  jobCard: {
    background: "#ffffff",
    padding: "22px",
    borderRadius: "18px",
    boxShadow: "0 8px 24px rgba(0,0,0,0.07)",
    marginBottom: "18px",
  },
  jobTitle: {
    marginBottom: "10px",
    color: "#0f172a",
  },
  actionRow: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
    marginTop: "16px",
  },
  editButton: {
    padding: "10px 16px",
    border: "none",
    borderRadius: "10px",
    background: "#facc15",
    color: "#111827",
    cursor: "pointer",
    fontWeight: "700",
  },
  deleteButton: {
    padding: "10px 16px",
    border: "none",
    borderRadius: "10px",
    background: "#ef4444",
    color: "#ffffff",
    cursor: "pointer",
    fontWeight: "700",
  },
  viewButton: {
    padding: "10px 16px",
    border: "none",
    borderRadius: "10px",
    background: "#2563eb",
    color: "#ffffff",
    cursor: "pointer",
    fontWeight: "700",
  },
  applicantsSection: {
    marginTop: "30px",
  },
  applicantCard: {
    background: "#ffffff",
    padding: "22px",
    borderRadius: "18px",
    boxShadow: "0 8px 24px rgba(0,0,0,0.07)",
    marginBottom: "18px",
  },
  applicantName: {
    marginBottom: "12px",
    color: "#0f172a",
  },
  applicantActions: {
    marginTop: "18px",
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
    alignItems: "center",
  },
  shortlistButton: {
    padding: "10px 16px",
    border: "none",
    borderRadius: "10px",
    background: "#22c55e",
    color: "#ffffff",
    cursor: "pointer",
    fontWeight: "700",
  },
  rejectButton: {
    padding: "10px 16px",
    border: "none",
    borderRadius: "10px",
    background: "#ef4444",
    color: "#ffffff",
    cursor: "pointer",
    fontWeight: "700",
  },
  scheduleButton: {
    padding: "10px 16px",
    border: "none",
    borderRadius: "10px",
    background: "#7c3aed",
    color: "#ffffff",
    cursor: "pointer",
    fontWeight: "700",
  },
  selectButton: {
    padding: "10px 16px",
    border: "none",
    borderRadius: "10px",
    background: "#16a34a",
    color: "#ffffff",
    cursor: "pointer",
    fontWeight: "700",
  },
  datetimeInput: {
    padding: "10px 12px",
    borderRadius: "10px",
    border: "1px solid #cbd5e1",
    fontSize: "14px",
  },
  finalText: {
    fontWeight: "700",
    color: "#0f172a",
  },
  emptyText: {
    color: "#475569",
  },
};

export default RecruiterDashboard;