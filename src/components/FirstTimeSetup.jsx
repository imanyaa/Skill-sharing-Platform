import React, { useState } from "react";
import { auth } from "../firebase"; // ✅ ADD THIS
import "./FirstTimeSetup.css";

const FirstTimeSetup = ({ onClose }) => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    role: "Learner"
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("http://localhost:5000/api/profile", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        setMessage("✅ Profile saved successfully!");

        // ✅ SAVE NAME IN LOCALSTORAGE
        const user = auth.currentUser;
        if (user) {
          localStorage.setItem("userName_" + user.email, formData.name);
        }

        // close popup after 1 second
        setTimeout(() => {
          if (onClose) onClose();
        }, 1000);

      } else {
        setMessage("❌ " + (data.message || "Failed to save profile"));
      }

    } catch (error) {
      console.error("Fetch Error:", error);
      setMessage("❌ Cannot connect to server.");
    }

    setLoading(false);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <h2>Complete Your Profile</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input
              type="text"
              name="phone"
              placeholder="Enter phone number"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Choose Role</label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
            >
              <option value="Learner">Learner</option>
              <option value="Skill Provider">Skill Provider</option>
              <option value="Both">Both</option>
            </select>
          </div>

          <button
            type="submit"
            className="submit-btn"
            disabled={loading}
          >
            {loading ? "Saving..." : "Submit"}
          </button>
        </form>

        {message && (
          <div
            style={{
              marginTop: "15px",
              padding: "10px",
              backgroundColor: "#f0f0f0",
              borderRadius: "5px",
              fontWeight: "bold"
            }}
          >
            {message}
          </div>
        )}
      </div>
    </div>
  );
};

export default FirstTimeSetup;