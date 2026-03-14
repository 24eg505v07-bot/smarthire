import React, { useState } from "react";
import { screenResume } from "../services/aiService";

function AiResumeScreeningPage() {
  const [resume, setResume] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState(null);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!resume || !jobDescription.trim()) {
      setMessage("Please upload resume and enter job description");
      return;
    }

    try {
      const data = await screenResume(resume, jobDescription);
      setResult(data);
      setMessage("Resume screened successfully");
    } catch (error) {
      setMessage("Failed to screen resume");
      setResult(null);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.heading}>AI Resume Screening</h2>

        <form onSubmit={handleSubmit}>
          <div style={styles.field}>
            <label style={styles.label}>Upload Resume</label>
            <input
              type="file"
              accept=".pdf,.docx,.txt"
              onChange={(e) => setResume(e.target.files[0])}
              style={styles.input}
            />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Job Description</label>
            <textarea
              rows="8"
              placeholder="Paste job description here..."
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              style={styles.textarea}
            />
          </div>

          <button type="submit" style={styles.button}>
            Screen Resume
          </button>
        </form>

        {message && <p style={styles.message}>{message}</p>}

        {result && (
          <div style={styles.resultBox}>
            <h3 style={styles.resultTitle}>Match Percentage: {result.matchPercentage}%</h3>

            <p>
              <strong>Feedback:</strong> {result.feedback}
            </p>

            <div style={styles.listBox}>
              <strong>Matched Skills:</strong>
              <ul>
                {result.matchedSkills && result.matchedSkills.length > 0 ? (
                  result.matchedSkills.map((skill, index) => (
                    <li key={index}>{skill}</li>
                  ))
                ) : (
                  <li>No matched skills found</li>
                )}
              </ul>
            </div>

            <div style={styles.listBox}>
              <strong>Missing Skills:</strong>
              <ul>
                {result.missingSkills && result.missingSkills.length > 0 ? (
                  result.missingSkills.map((skill, index) => (
                    <li key={index}>{skill}</li>
                  ))
                ) : (
                  <li>No missing skills</li>
                )}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #dbeafe, #ede9fe, #fce7f3)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "30px",
  },
  card: {
    width: "100%",
    maxWidth: "850px",
    background: "#ffffff",
    padding: "30px",
    borderRadius: "20px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
  },
  heading: {
    textAlign: "center",
    marginBottom: "20px",
    color: "#1e293b",
  },
  field: {
    marginBottom: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  label: {
    fontWeight: "600",
    color: "#334155",
  },
  input: {
    padding: "10px",
  },
  textarea: {
    padding: "12px",
    borderRadius: "12px",
    border: "1px solid #cbd5e1",
    resize: "vertical",
    fontSize: "15px",
  },
  button: {
    width: "100%",
    padding: "14px",
    border: "none",
    borderRadius: "12px",
    background: "linear-gradient(90deg, #2563eb, #7c3aed)",
    color: "#fff",
    fontSize: "16px",
    cursor: "pointer",
    fontWeight: "bold",
  },
  message: {
    marginTop: "15px",
    textAlign: "center",
    color: "#0f172a",
    fontWeight: "500",
  },
  resultBox: {
    marginTop: "25px",
    padding: "20px",
    borderRadius: "16px",
    background: "#f8fafc",
    border: "1px solid #e2e8f0",
  },
  resultTitle: {
    color: "#0f172a",
    marginBottom: "15px",
  },
  listBox: {
    marginTop: "15px",
  },
};

export default AiResumeScreeningPage;