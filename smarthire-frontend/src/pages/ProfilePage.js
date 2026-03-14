import React, { useEffect, useState } from "react";
import "./ProfilePage.css";

function ProfilePage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    gender: "",
    qualification: "",
    skills: "",
    address: "",
  });
  const [message, setMessage] = useState("");

  useEffect(() => {
    setForm({
      name: localStorage.getItem("name") || "",
      email: localStorage.getItem("email") || "",
      phone: localStorage.getItem("profile_phone") || "",
      gender: localStorage.getItem("profile_gender") || "",
      qualification: localStorage.getItem("profile_qualification") || "",
      skills: localStorage.getItem("profile_skills") || "",
      address: localStorage.getItem("profile_address") || "",
    });
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const saveProfile = (e) => {
    e.preventDefault();

    localStorage.setItem("name", form.name);
    localStorage.setItem("profile_phone", form.phone);
    localStorage.setItem("profile_gender", form.gender);
    localStorage.setItem("profile_qualification", form.qualification);
    localStorage.setItem("profile_skills", form.skills);
    localStorage.setItem("profile_address", form.address);

    setMessage("Profile saved successfully");
  };

  return (
    <div className="profile-page">
      <div className="profile-header">
        <h1>My Profile</h1>
        <p>Update your personal details and career profile.</p>
      </div>

      <div className="profile-container">
        {message && <p className="profile-message">{message}</p>}

        <form className="profile-form-card" onSubmit={saveProfile}>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            disabled
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone"
            value={form.phone}
            onChange={handleChange}
          />

          <select name="gender" value={form.gender} onChange={handleChange}>
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>

          <input
            type="text"
            name="qualification"
            placeholder="Qualification"
            value={form.qualification}
            onChange={handleChange}
          />

          <textarea
            name="skills"
            placeholder="Skills"
            value={form.skills}
            onChange={handleChange}
          />

          <textarea
            name="address"
            placeholder="Address"
            value={form.address}
            onChange={handleChange}
          />

          <button type="submit">Save Profile</button>
        </form>
      </div>
    </div>
  );
}

export default ProfilePage;