import React, { useState, useEffect } from "react";
import { FaEdit } from "react-icons/fa";
import { auth } from "../firebase";
import "./profile.css";

export default function Profile() {

  const [isEditing, setIsEditing] = useState(false);
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);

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

  /* ================= FETCH PROFILE ================= */

  const fetchProfile = async () => {

    try {

      setLoading(true);

      // 🔥 GET FIREBASE USER
      const user = auth.currentUser;

      if (!user || !user.email) {
        console.log("No logged user");
        setLoading(false);
        return;
      }

      const email = user.email;

      // 🔥 GET PROFILE BY EMAIL
      const res = await fetch(
        `http://localhost:5000/api/profile/${email}`
      );

      // PROFILE NOT FOUND
      if (!res.ok) {

        setFormData((prev) => ({
          ...prev,
          email,
          username: email.split("@")[0]
        }));

        setLoading(false);
        return;
      }

      const data = await res.json();

      setFormData({
        fullName: data.name || "",

        username: data.email
          ? data.email.split("@")[0]
          : "",

        email: data.email || "",

        phone: data.phone || "",

        city: data.location || "",

        bio: data.bio || "",

        skills: data.skills
          ? data.skills.split(", ")
          : [],

        experience: data.experience || "Beginner",

        joinedDate: data.createdAt
          ? new Date(data.createdAt).toLocaleDateString()
          : ""
      });

      setLoading(false);

    } catch (err) {

      console.log("Fetch Error:", err);
      setLoading(false);

    }

  };

  /* ================= HANDLE CHANGE ================= */

  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));

  };

  /* ================= SAVE PROFILE ================= */

  const handleSave = async () => {

    try {

      const res = await fetch(
        `http://localhost:5000/api/profile/${formData.email}`,
        {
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

            skills: Array.isArray(formData.skills)
              ? formData.skills.join(", ")
              : formData.skills,

            experience: formData.experience,

            role: "student",

            paidSessions: false,

            price: 0
          })
        }
      );

      const data = await res.json();

      if (!res.ok) {

        alert(data.message || "Save failed");
        return;

      }

      setSaved(true);

      setIsEditing(false);

      fetchProfile();

      setTimeout(() => {

        setSaved(false);

      }, 3000);

    } catch (err) {

      console.log("Save Error:", err);

      alert("Server Error");

    }

  };

  /* ================= USER INITIALS ================= */

  const initials = formData.fullName
    ? formData.fullName
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
    : "U";

  /* ================= LOADING ================= */

  if (loading) {

    return (
      <div className="profile-page">
        <div className="profile-card">
          <h2>Loading Profile...</h2>
        </div>
      </div>
    );

  }

  /* ================= EDIT MODE ================= */

  if (isEditing) {

    return (

      <div className="profile-page">

        <div className="edit-profile-card">

          <h2>Edit Profile</h2>

          <div className="form-group">

            <label>Full Name</label>

            <input
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
            />

          </div>

          <div className="form-group">

            <label>Email</label>

            <input
              name="email"
              value={formData.email}
              disabled
            />

          </div>

          <div className="form-group">

            <label>Phone</label>

            <input
              name="phone"
              value={formData.phone}
              onChange={handleChange}
            />

          </div>

          <div className="form-group">

            <label>City</label>

            <input
              name="city"
              value={formData.city}
              onChange={handleChange}
            />

          </div>

          <div className="form-group">

            <label>Bio</label>

            <textarea
              name="bio"
              value={formData.bio}
              onChange={handleChange}
            />

          </div>

          <div className="form-group">

            <label>Experience</label>

            <select
              name="experience"
              value={formData.experience}
              onChange={handleChange}
            >

              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
              <option>Expert</option>

            </select>

          </div>

          <div className="button-group">

            <button
              className="save-btn"
              onClick={handleSave}
            >
              Save
            </button>

            <button
              className="cancel-btn"
              onClick={() => setIsEditing(false)}
            >
              Cancel
            </button>

          </div>

        </div>

      </div>

    );

  }

  /* ================= VIEW MODE ================= */

  return (

    <div className="profile-page">

      <div className="profile-card">

        <div className="profile-header-top">

          <div className="profile-left">

            <div className="avatar-display">
              {initials}
            </div>

            <div>

              <h2>
                {formData.fullName || "SkillHub User"}
              </h2>

              <p>
                {formData.email}
              </p>

            </div>

          </div>

          <button
            className="edit-profile-btn"
            onClick={() => setIsEditing(true)}
          >
            <FaEdit />
            Edit Profile
          </button>

        </div>

        <div className="profile-details">

          <div className="detail-section">

            <label>Bio</label>

            <p>
              {formData.bio || "No bio added"}
            </p>

          </div>

          <div className="detail-row">

            <div className="detail-item">
              📧 {formData.email}
            </div>

            <div className="detail-item">
              📞 {formData.phone || "No phone"}
            </div>

          </div>

          <div className="detail-row">

            <div className="detail-item">
              📍 {formData.city || "No city"}
            </div>

            <div className="detail-item">
              📅 Joined {formData.joinedDate || "Unknown"}
            </div>

          </div>

          <div className="detail-section">

            <label>Experience</label>

            <div className="experience-badge">
              {formData.experience}
            </div>

          </div>

          <div className="detail-section">

            <label>Skills</label>

            <div className="skills-wrap">

              {formData.skills.length > 0 ? (

                formData.skills.map((skill, index) => (

                  <div
                    className="skill-badge"
                    key={index}
                  >
                    {skill}
                  </div>

                ))

              ) : (

                <div className="skill-badge">
                  No skills added
                </div>

              )}

            </div>

          </div>

        </div>

      </div>

      {saved && (
        <div className="success-message">
          ✅ Profile saved successfully
        </div>
      )}

    </div>

  );

}