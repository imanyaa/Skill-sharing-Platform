import React, { useState, useEffect } from "react";
import { FaEdit } from "react-icons/fa";
import "./profile.css";

export default function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  const [saved, setSaved] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    username: "",
    email: "",
    phone: "",
    city: "",
    bio: "",
    skills: [],
    experience: "Beginner",
    joinedDate: ""
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/profile");
      const data = await res.json();

      setFormData({
        fullName: data.name || "",
        username: data.email?.split("@")[0] || "",
        email: data.email || "",
        phone: data.phone || "",
        city: data.location || "",
        bio: data.bio || "",
        skills: data.skills ? data.skills.split(", ") : [],
        experience: data.experience || "Beginner",
        joinedDate: data.createdAt
          ? new Date(data.createdAt).toLocaleDateString()
          : ""
      });
    } catch (err) {
      console.error(err);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  /* 🔥 REAL SAVE */
  const handleSave = async () => {
    try {
      await fetch("http://localhost:5000/api/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          location: formData.city,
          bio: formData.bio,
          skills: formData.skills.join(", "),
          experience: formData.experience
        })
      });

      setSaved(true);
      setIsEditing(false);
      setTimeout(() => setSaved(false), 3000);

    } catch (err) {
      console.error("Save error:", err);
    }
  };

  const initials = formData.fullName
    ? formData.fullName.split(" ").map(n => n[0]).join("").toUpperCase()
    : "U";

  /* ================= EDIT ================= */
  if (isEditing) {
    return (
      <div className="profile-page">
        <div className="edit-profile-card">
          <h2>Edit Profile</h2>

          <div className="form-group">
            <label>Full Name</label>
            <input name="fullName" value={formData.fullName} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input name="email" value={formData.email} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Phone</label>
            <input name="phone" value={formData.phone} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>City</label>
            <input name="city" value={formData.city} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Bio</label>
            <textarea name="bio" value={formData.bio} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Experience</label>
            <select name="experience" value={formData.experience} onChange={handleChange}>
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
              <option>Expert</option>
            </select>
          </div>

          <div className="button-group">
            <button className="save-btn" onClick={handleSave}>Save</button>
            <button className="cancel-btn" onClick={() => setIsEditing(false)}>Cancel</button>
          </div>
        </div>
      </div>
    );
  }

  /* ================= VIEW ================= */
  return (
    <div className="profile-page">
      <div className="profile-card">

        <div className="profile-header-top">
          <div className="profile-left">
            <div className="avatar-display">{initials}</div>

            <div>
              <h2>{formData.fullName}</h2>
              <p>{formData.email}</p>
            </div>
          </div>

          <button className="edit-profile-btn" onClick={() => setIsEditing(true)}>
            <FaEdit /> Edit Profile
          </button>
        </div>

        <div className="profile-details">

          <div className="detail-section">
            <label>Bio</label>
            <p>{formData.bio}</p>
          </div>

          <div className="detail-row">
            <div className="detail-item">📧 {formData.email}</div>
            <div className="detail-item">📞 {formData.phone}</div>
          </div>

          <div className="detail-row">
            <div className="detail-item">📍 {formData.city}</div>
            <div className="detail-item">📅 Joined {formData.joinedDate}</div>
          </div>

          <div className="detail-section">
            <label>Experience</label>
            <div className="experience-badge">{formData.experience}</div>
          </div>

        </div>
      </div>

      {saved && <div className="success-message">✅ Profile saved!</div>}
    </div>
  );
}