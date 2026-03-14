import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./JobsPage.css";

function JobsPage() {
  const [jobs, setJobs] = useState([]);
  const [titleSearch, setTitleSearch] = useState("");
  const [companyFilter, setCompanyFilter] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetchAllJobs();
  }, []);

  const fetchAllJobs = async () => {
    try {
      const res = await API.get("/jobs/all");
      setJobs(res.data || []);
    } catch (error) {
      setMessage("Failed to load jobs");
    }
  };

  const uniqueCompanies = useMemo(() => {
    return [...new Set(jobs.map((job) => job.company).filter(Boolean))];
  }, [jobs]);

  const uniqueLocations = useMemo(() => {
    return [...new Set(jobs.map((job) => job.location).filter(Boolean))];
  }, [jobs]);

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const matchesTitle =
        !titleSearch ||
        job.title?.toLowerCase().includes(titleSearch.toLowerCase());

      const matchesCompany =
        !companyFilter || job.company === companyFilter;

      const matchesLocation =
        !locationFilter || job.location === locationFilter;

      return matchesTitle && matchesCompany && matchesLocation;
    });
  }, [jobs, titleSearch, companyFilter, locationFilter]);

  const clearFilters = () => {
    setTitleSearch("");
    setCompanyFilter("");
    setLocationFilter("");
  };

  const handleApply = (job) => {
    const token = localStorage.getItem("token");
    const role = (localStorage.getItem("role") || "").replace("ROLE_", "").toUpperCase();

    if (!token) {
      navigate("/login");
      return;
    }

    if (role !== "JOBSEEKER") {
      setMessage("Only job seekers can apply for jobs");
      return;
    }

    navigate("/apply-job", { state: { job } });
  };

  return (
    <div className="jobs-page">
      <div className="jobs-hero">
        <h1>Discover Your Next Opportunity</h1>
        <p>Search jobs, filter by company and location, and apply easily.</p>

        <div className="jobs-search-box advanced-filters">
          <input
            type="text"
            placeholder="Search by job title"
            value={titleSearch}
            onChange={(e) => setTitleSearch(e.target.value)}
          />

          <select value={companyFilter} onChange={(e) => setCompanyFilter(e.target.value)}>
            <option value="">All Companies</option>
            {uniqueCompanies.map((company) => (
              <option key={company} value={company}>
                {company}
              </option>
            ))}
          </select>

          <select value={locationFilter} onChange={(e) => setLocationFilter(e.target.value)}>
            <option value="">All Locations</option>
            {uniqueLocations.map((location) => (
              <option key={location} value={location}>
                {location}
              </option>
            ))}
          </select>

          <button onClick={clearFilters}>Clear</button>
        </div>
      </div>

      <div className="jobs-container">
        {message && <p className="jobs-message">{message}</p>}

        {filteredJobs.length === 0 ? (
          <div className="empty-state">No jobs found.</div>
        ) : (
          <div className="jobs-grid">
            {filteredJobs.map((job) => (
              <div key={job.id} className="job-card">
                <div className="job-card-top">
                  <h3>{job.title}</h3>
                  <span className="job-badge">{job.location}</span>
                </div>

                <p><strong>Company:</strong> {job.company}</p>
                <p><strong>Salary:</strong> {job.salary}</p>
                <p className="job-description">{job.description}</p>

                <button className="apply-btn" onClick={() => handleApply(job)}>
                  Apply Now
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default JobsPage;