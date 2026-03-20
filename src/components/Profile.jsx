import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../firebase";
import { FaEdit, FaPlusCircle, FaTimes } from "react-icons/fa";
import "./profile.css";

export default function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [newSkill, setNewSkill] = useState("");
  const [newGroup, setNewGroup] = useState("");
  const [newCertificate, setNewCertificate] = useState("");
  const [saved, setSaved] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    username: "",
    email: "",
    phone: "",
    city: "",
    bio: "",
    skills: [],
    groupsJoined: [],
    certificates: [],
    experience: "Beginner",
    isPremium: false,
    offerPaidSessions: false,
    pricePerHour: 10,
    joinedDate: ""
  });

  useEffect(() => {
    const current = auth.currentUser;
    if (current) {
      setUser(current);
      // Fetch profile data
      fetchProfile(current.email);
    }
  }, []);

  const fetchProfile = async (email) => {
    try {
      const response = await fetch(`http://localhost:5000/api/profile/${email}`);
      if (response.ok) {
        const profile = await response.json();
        setFormData({
          fullName: profile.name || "",
          username: profile.email?.split("@")[0] || "",
          email: profile.email || "",
          phone: profile.phone || "",
          city: profile.location || "",
          bio: profile.bio || "",
          skills: profile.skills ? profile.skills.split(", ") : [],
          groupsJoined: [], // Assuming groups are not stored yet
          certificates: [], // Assuming certificates are not stored yet
          experience: profile.experience || "Beginner",
          isPremium: false, // Assuming not stored
          offerPaidSessions: profile.paidSessions || false,
          pricePerHour: profile.price || 10,
          joinedDate: profile.createdAt ? new Date(profile.createdAt).toLocaleDateString() : ""
        });
      } else {
        console.log("Profile not found, using defaults");
      }
    } catch (error) {
      console.error("Error fetching profile:", error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleToggle = (field) => {
    setFormData(prev => ({ ...prev, [field]: !prev[field] }));
  };

  const addSkill = () => {
    if (newSkill.trim() && !formData.skills.includes(newSkill)) {
      setFormData(prev => ({ ...prev, skills: [...prev.skills, newSkill] }));
      setNewSkill("");
    }
  };

  const removeSkill = (idx) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== idx)
    }));
  };

  const addGroup = () => {
    if (newGroup.trim() && !formData.groupsJoined.includes(newGroup)) {
      setFormData(prev => ({ ...prev, groupsJoined: [...prev.groupsJoined, newGroup] }));
      setNewGroup("");
    }
  };

  const removeGroup = (idx) => {
    setFormData(prev => ({
      ...prev,
      groupsJoined: prev.groupsJoined.filter((_, i) => i !== idx)
    }));
  };

  const addCertificate = () => {
    if (newCertificate.trim() && !formData.certificates.includes(newCertificate)) {
      setFormData(prev => ({ ...prev, certificates: [...prev.certificates, newCertificate] }));
      setNewCertificate("");
    }
  };

  const removeCertificate = (idx) => {
    setFormData(prev => ({
      ...prev,
      certificates: prev.certificates.filter((_, i) => i !== idx)
    }));
  };

  const handleSave = () => {
    setSaved(true);
    setIsEditing(false);
    setTimeout(() => setSaved(false), 3000);
  };

  const initials = formData?.fullName
    ? formData.fullName
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
    : "D";

  if (isEditing) {
    return (
      <div className="profile-page">
        <div className="edit-profile-card">
          <h2><FaEdit /> Edit Profile</h2>
          <p>Update your details and skills</p>

          <div className="edit-grid">
            {/* Left Section */}
            <div className="edit-left">
              {/* Profile Photo */}
              <div className="section-card">
                <h3>Profile Photo</h3>
                <div className="photo-upload">
                  <div className="avatar-large">{initials}</div>
                  <button className="change-photo-btn">Change Photo</button>
                </div>

                <div className="form-group">
                  <label>Username</label>
                  <input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleInputChange}
                    placeholder="Username"
                  />
                </div>

                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Email"
                  />
                </div>

                <div className="premium-section">
                  <div className="premium-label">⭐ Premium Member</div>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={formData.isPremium}
                      onChange={() => handleToggle("isPremium")}
                    />
                    <span className="slider"></span>
                  </label>
                  <span className="toggle-text">Enabled</span>
                </div>
              </div>

              {/* Skills */}
              <div className="section-card">
                <h3>Skills</h3>
                <div className="tags-container">
                  {formData.skills.map((skill, idx) => (
                    <span key={idx} className="tag-item">
                      {skill}
                      <FaTimes className="remove-icon" onClick={() => removeSkill(idx)} />
                    </span>
                  ))}
                </div>
                <div className="add-item-form">
                  <input
                    type="text"
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    placeholder="Add a skill"
                    onKeyPress={(e) => e.key === "Enter" && addSkill()}
                  />
                  <button onClick={addSkill}><FaPlusCircle /> Add Skill</button>
                </div>
              </div>

              {/* Groups Joined */}
              <div className="section-card">
                <h3>Groups Joined</h3>
                <div className="tags-container">
                  {formData.groupsJoined.map((group, idx) => (
                    <span key={idx} className="tag-item">
                      📚 {group}
                      <FaTimes className="remove-icon" onClick={() => removeGroup(idx)} />
                    </span>
                  ))}
                </div>
                <div className="add-item-form">
                  <input
                    type="text"
                    value={newGroup}
                    onChange={(e) => setNewGroup(e.target.value)}
                    placeholder="Add a group"
                    onKeyPress={(e) => e.key === "Enter" && addGroup()}
                  />
                  <button onClick={addGroup}><FaPlusCircle /> Join Group</button>
                </div>
              </div>

              {/* Certificates */}
              <div className="section-card">
                <h3>Certificates</h3>
                <div className="tags-container">
                  {formData.certificates.map((cert, idx) => (
                    <span key={idx} className="tag-item">
                      📜 {cert}
                      <FaTimes className="remove-icon" onClick={() => removeCertificate(idx)} />
                    </span>
                  ))}
                </div>
                <div className="add-item-form">
                  <input
                    type="text"
                    value={newCertificate}
                    onChange={(e) => setNewCertificate(e.target.value)}
                    placeholder="Add a certificate"
                    onKeyPress={(e) => e.key === "Enter" && addCertificate()}
                  />
                  <button onClick={addCertificate}><FaPlusCircle /> Add Certificate</button>
                </div>
              </div>
            </div>

            {/* Right Section */}
            <div className="edit-right">
              <div className="section-card">
                <h3>Personal Information</h3>

                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder="Full Name"
                  />
                </div>

                <div className="form-group">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Phone Number"
                  />
                </div>

                <div className="form-group">
                  <label>City, Country</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    placeholder="City, Country"
                  />
                </div>

                <div className="form-group">
                  <label>Bio / Description</label>
                  <textarea
                    name="bio"
                    value={formData.bio}
                    onChange={handleInputChange}
                    placeholder="Tell us about yourself"
                    rows="5"
                  />
                </div>

                <div className="experience-section">
                  <label>Experience Level</label>
                  <select name="experience" value={formData.experience} onChange={handleInputChange}>
                    <option>Beginner</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                    <option>Expert</option>
                  </select>
                </div>

                <div className="offer-sessions">
                  <div>
                    <label>Offer Paid Sessions</label>
                  </div>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={formData.offerPaidSessions}
                      onChange={() => handleToggle("offerPaidSessions")}
                    />
                    <span className="slider"></span>
                  </label>
                </div>

                <div className="form-group">
                  <label>Price per hour ($)</label>
                  <input
                    type="number"
                    name="pricePerHour"
                    value={formData.pricePerHour}
                    onChange={handleInputChange}
                    placeholder="Price per hour"
                  />
                </div>
              </div>

              <div className="button-group">
                <button className="save-btn" onClick={handleSave}>Save Changes</button>
                <button className="cancel-btn" onClick={() => setIsEditing(false)}>Cancel</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <div className="profile-card">
        <div className="profile-header-top">
          <div className="profile-left">
            <div className="avatar-display">{initials}</div>
            <div className="profile-info">
              <h2>{formData.fullName} 👋</h2>
              {formData.isPremium && <span className="premium-badge">⭐ Premium Member</span>}
              <p className="skills-display">{formData.skills.join(" | ")}</p>
            </div>
          </div>
          <button className="edit-profile-btn" onClick={() => setIsEditing(true)}>
            <FaEdit /> Edit Profile
          </button>
        </div>

        <div className="profile-details">
          <div className="detail-section">
            <label>Description / Bio:</label>
            <p>{formData.bio}</p>
          </div>

          <div className="detail-row">
            <div className="detail-item">
              <span className="icon">📧</span>
              <span>{formData.email}</span>
            </div>
            <div className="detail-item">
              <span className="icon">📅</span>
              <span>Joined {formData.joinedDate}</span>
            </div>
          </div>

          <div className="detail-row">
            <div className="detail-item">
              <span className="icon">📍</span>
              <span>{formData.city}</span>
            </div>
            <div className="detail-item">
              <span className="icon">📞</span>
              <span>{formData.phone}</span>
            </div>
          </div>

          <div className="detail-section">
            <label>Experience Level:</label>
            <div className="experience-badge">{formData.experience}</div>
          </div>

          {formData.offerPaidSessions && (
            <div className="detail-section">
              <label>Paid Sessions:</label>
              <div className="paid-session-info">
                <span className="price">${formData.pricePerHour}/hour</span>
                <span className="available">Available for paid sessions</span>
              </div>
            </div>
          )}

          <div className="detail-section">
            <label>Groups Joined:</label>
            <div className="groups-list">
              {formData.groupsJoined.map((group, idx) => (
                <span key={idx} className="group-tag">📚 {group}</span>
              ))}
            </div>
          </div>

          <div className="detail-section">
            <label>Certificates:</label>
            <div className="certificates-list">
              {formData.certificates.map((cert, idx) => (
                <span key={idx} className="certificate-tag">📜 {cert}</span>
              ))}
            </div>
          </div>

          <div className="detail-section">
            <label>Content Shared:</label>
            <div className="content-stats">
              <div className="stat-item">
                <span className="stat-number">12</span>
                <span className="stat-label">Videos Uploaded</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">8</span>
                <span className="stat-label">PDFs Shared</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">24</span>
                <span className="stat-label">Total Views</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {saved && <div className="success-message">✅ Profile saved successfully!</div>}
    </div>
  );
}
