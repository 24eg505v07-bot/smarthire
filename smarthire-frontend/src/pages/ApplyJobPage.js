import React, { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../services/api";
import "./ApplyJobPage.css";

function ApplyJobPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const job = location.state?.job;

  const [form, setForm] = useState({
    fullName: localStorage.getItem("name") || "",
    phone: "",
    dateOfBirth: "",
    gender: "",
    address: "",
    qualification: "",
    skills: "",
    coverLetter: "",
  });

  const [resume, setResume] = useState(null);
  const [message, setMessage] = useState("");
  const [captchaInput, setCaptchaInput] = useState("");

  const captchaText = useMemo(() => {
    return "SH" + Math.floor(1000 + Math.random() * 9000);
  }, []);

  if (!job) {
    return (
      <div className="apply-page">
        <div className="apply-container">
          <div className="apply-empty">
            <h2>No job selected</h2>
            <p>Please go back to the Jobs page and choose a job first.</p>
            <button onClick={() => navigate("/jobs")}>Go to Jobs</button>
          </div>
        </div>
      </div>
    );
  }

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!resume) {
      setMessage("Please upload your resume");
      return;
    }

    if (captchaInput !== captchaText) {
      setMessage("Captcha does not match");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("jobId", job.id);
      formData.append("fullName", form.fullName);
      formData.append("phone", form.phone);
      formData.append("dateOfBirth", form.dateOfBirth);
      formData.append("gender", form.gender);
      formData.append("address", form.address);
      formData.append("qualification", form.qualification);
      formData.append("skills", form.skills);
      formData.append("coverLetter", form.coverLetter);
      formData.append("resume", resume);

      const res = await API.post("/applications/apply", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setMessage(res.data?.message || "Application submitted successfully");

      setTimeout(() => {
        navigate("/jobseeker-dashboard");
      }, 1200);
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        error.response?.data?.error ||
        "Failed to apply"
      );
    }
  };

  return (
    <div className="apply-page">
      <div className="apply-container">
        <div className="apply-job-card">
          <h2>{job.title}</h2>
          <p><strong>Company:</strong> {job.company}</p>
          <p><strong>Location:</strong> {job.location}</p>
          <p><strong>Salary:</strong> {job.salary}</p>
          <p><strong>Description:</strong> {job.description}</p>
        </div>

        <div className="apply-form-card">
          <h2>Application Form</h2>

          {message && <p className="apply-message">{message}</p>}

          <form className="apply-form" onSubmit={handleSubmit}>
            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              value={form.fullName}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              value={form.phone}
              onChange={handleChange}
              required
            />

            <input
              type="date"
              name="dateOfBirth"
              value={form.dateOfBirth}
              onChange={handleChange}
              required
            />

            <select
              name="gender"
              value={form.gender}
              onChange={handleChange}
              required
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>

            <textarea
              name="address"
              placeholder="Address / College"
              value={form.address}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="qualification"
              placeholder="Highest Qualification"
              value={form.qualification}
              onChange={handleChange}
              required
            />

            <textarea
              name="skills"
              placeholder="Skills"
              value={form.skills}
              onChange={handleChange}
              required
            />

            <textarea
              name="coverLetter"
              placeholder="Cover Letter"
              value={form.coverLetter}
              onChange={handleChange}
              rows="5"
            />

            <input
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={(e) => setResume(e.target.files[0])}
              required
            />

            <div className="captcha-box">
              <p className="captcha-text">{captchaText}</p>
              <input
                type="text"
                placeholder="Enter captcha"
                value={captchaInput}
                onChange={(e) => setCaptchaInput(e.target.value)}
                required
              />
            </div>

            <button type="submit">Apply Now</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ApplyJobPage;