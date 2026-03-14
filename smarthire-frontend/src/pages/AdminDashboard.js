import React, { useEffect, useState } from "react";
import API from "../services/api";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    loadAll();
  }, []);

  const loadAll = async () => {
    try {
      const [statsRes, usersRes, jobsRes] = await Promise.all([
        API.get("/admin/dashboard"),
        API.get("/admin/users"),
        API.get("/admin/jobs"),
      ]);

      setStats(statsRes.data);
      setUsers(usersRes.data || []);
      setJobs(jobsRes.data || []);
      setMessage("");
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to load admin data");
    }
  };

  const deleteUser = async (userId) => {
    try {
      const res = await API.delete(`/admin/users/${userId}`);
      alert(res.data?.message || "User deleted successfully");
      loadAll();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to delete user");
    }
  };

  const deleteJob = async (jobId) => {
    try {
      const res = await API.delete(`/admin/jobs/${jobId}`);
      alert(res.data?.message || "Job deleted successfully");
      loadAll();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to delete job");
    }
  };

  return (
    <div className="admin-page">
      <div className="admin-hero">
        <h1>Admin Dashboard</h1>
        <p>Manage users, jobs and platform overview.</p>
      </div>

      <div className="admin-container">
        {message && <p className="admin-message">{message}</p>}

        {stats && (
          <div className="admin-stats-grid">
            <div className="admin-stat-card">
              <h3>Total Users</h3>
              <p>{stats.totalUsers}</p>
            </div>
            <div className="admin-stat-card">
              <h3>Recruiters</h3>
              <p>{stats.totalRecruiters}</p>
            </div>
            <div className="admin-stat-card">
              <h3>Job Seekers</h3>
              <p>{stats.totalJobSeekers}</p>
            </div>
            <div className="admin-stat-card">
              <h3>Total Jobs</h3>
              <p>{stats.totalJobs}</p>
            </div>
            <div className="admin-stat-card">
              <h3>Open Jobs</h3>
              <p>{stats.openJobs}</p>
            </div>
            <div className="admin-stat-card">
              <h3>Total Applications</h3>
              <p>{stats.totalApplications}</p>
            </div>
            <div className="admin-stat-card">
              <h3>Selected</h3>
              <p>{stats.selectedApplications}</p>
            </div>
            <div className="admin-stat-card">
              <h3>Rejected</h3>
              <p>{stats.rejectedApplications}</p>
            </div>
          </div>
        )}

        <div className="admin-section">
          <h2>Users</h2>
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Jobs Count</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.role}</td>
                    <td>{user.jobsCount}</td>
                    <td>
                      {user.role !== "ADMIN" ? (
                        <button className="admin-delete-btn" onClick={() => deleteUser(user.id)}>
                          Delete User
                        </button>
                      ) : (
                        <span className="admin-fixed">Protected</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="admin-section">
          <h2>Jobs</h2>
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Title</th>
                  <th>Company</th>
                  <th>Recruiter</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {jobs.map((job) => (
                  <tr key={job.id}>
                    <td>{job.id}</td>
                    <td>{job.title}</td>
                    <td>{job.company}</td>
                    <td>{job.recruiterName}</td>
                    <td>{job.closed ? "CLOSED" : "OPEN"}</td>
                    <td>
                      <button className="admin-delete-btn" onClick={() => deleteJob(job.id)}>
                        Delete Job
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;