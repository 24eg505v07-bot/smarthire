import React from "react";
import { Link } from "react-router-dom";
import "./HomePage.css";

function HomePage() {
  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-overlay"></div>

        <div className="hero-content">
          <span className="hero-badge">Smart Job Portal</span>

          <h1>
            Build Your <span>Career</span> with SmartHire
          </h1>

          <p>
            Find your dream job, upload your resume, and connect with recruiters
            easily in one smart platform.
          </p>

          <div className="hero-buttons">
            <Link to="/jobs" className="btn btn-light">
              Explore Jobs
            </Link>
            <Link to="/register" className="btn btn-green">
              Get Started
            </Link>
          </div>

          <div className="hero-stats">
            <div className="stat-card">
              <h3>500+</h3>
              <p>Jobs Posted</p>
            </div>
            <div className="stat-card">
              <h3>200+</h3>
              <p>Recruiters</p>
            </div>
            <div className="stat-card">
              <h3>1000+</h3>
              <p>Applications</p>
            </div>
          </div>
        </div>
      </section>

      <section className="features-section">
        <div className="section-title">
          <h2>Why Choose SmartHire?</h2>
          <p>Simple, modern and built for both job seekers and recruiters.</p>
        </div>

        <div className="features-grid">
          <div className="feature-card">
            <div className="icon-circle">🔍</div>
            <h3>Smart Job Search</h3>
            <p>
              Search jobs quickly using title, company, or location with an easy
              interface.
            </p>
          </div>

          <div className="feature-card">
            <div className="icon-circle">📄</div>
            <h3>Easy Apply</h3>
            <p>
              Upload your resume and apply to jobs smoothly in just a few clicks.
            </p>
          </div>

          <div className="feature-card">
            <div className="icon-circle">🧑‍💼</div>
            <h3>Recruiter Tools</h3>
            <p>
              Recruiters can post jobs, manage listings, and view applicants in
              one dashboard.
            </p>
          </div>

          <div className="feature-card">
            <div className="icon-circle">⚡</div>
            <h3>Fast Experience</h3>
            <p>
              Clean design, smooth interactions, and simple navigation for better
              usability.
            </p>
          </div>
        </div>
      </section>

      <section className="how-section">
        <div className="section-title">
          <h2>How It Works</h2>
          <p>Start using SmartHire in 3 easy steps.</p>
        </div>

        <div className="steps-grid">
          <div className="step-card">
            <div className="step-number">1</div>
            <h3>Create Account</h3>
            <p>Register as a Job Seeker or Recruiter in seconds.</p>
          </div>

          <div className="step-card">
            <div className="step-number">2</div>
            <h3>Explore or Post Jobs</h3>
            <p>Job seekers explore opportunities, recruiters publish openings.</p>
          </div>

          <div className="step-card">
            <div className="step-number">3</div>
            <h3>Apply & Connect</h3>
            <p>Apply with resume and let recruiters review your profile easily.</p>
          </div>
        </div>
      </section>

      <section className="roles-section">
        <div className="section-title">
          <h2>Made for Both Roles</h2>
        </div>

        <div className="roles-grid">
          <div className="role-card seeker-card">
            <h3>For Job Seekers</h3>
            <ul>
              <li>Browse available jobs</li>
              <li>Upload resume while applying</li>
              <li>Track applications</li>
              <li>Simple and quick process</li>
            </ul>
            <Link to="/jobs" className="role-btn">
              Find Jobs
            </Link>
          </div>

          <div className="role-card recruiter-card">
            <h3>For Recruiters</h3>
            <ul>
              <li>Post and manage jobs</li>
              <li>View all applicants</li>
              <li>Download resumes</li>
              <li>Manage hiring better</li>
            </ul>
            <Link to="/register" className="role-btn">
              Join as Recruiter
            </Link>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-box">
          <h2>Ready to Get Started?</h2>
          <p>
            Join SmartHire today and make hiring and job searching easier than
            ever.
          </p>
          <div className="cta-buttons">
            <Link to="/register" className="btn btn-green">
              Create Account
            </Link>
            <Link to="/login" className="btn btn-outline">
              Login Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;