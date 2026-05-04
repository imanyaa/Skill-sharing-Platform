import React, { useState } from "react";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";
import "./FirstTimeSetup.css";
import pop_u1 from "../assets/pop_u1.png";

const FirstTimeSetup = ({ onClose }) => {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    location: "",
    bio: "",
    role: "Learner",
    skills: "",
    experience: "Beginner",
    paidSessions: false,
    price: 10
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {

    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    setLoading(true);
    setMessage("");

    try {

      const user = auth.currentUser;

      // ✅ CHECK USER
      if (!user) {

        setMessage("❌ User not logged in");
        setLoading(false);
        return;

      }

      // ✅ SAVE EMAIL TO LOCAL STORAGE
      localStorage.setItem("userEmail", user.email);

      // ✅ SAVE PROFILE TO MONGODB
      const response = await fetch(
        `http://localhost:5000/api/profile/${user.email}`,
        {

          method: "PUT",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({

            ...formData,

            email: user.email

          })

        }
      );

      const data = await response.json();

      console.log("PROFILE RESPONSE:", data);

      // ✅ SUCCESS
      if (response.ok) {

        localStorage.setItem(
          "userName_" + user.email,
          formData.name
        );

        localStorage.setItem(
          "firstLogin_" + user.email,
          "true"
        );

        setMessage("✅ Profile saved successfully!");

        setTimeout(() => {

          onClose();

          navigate("/dashboard");

        }, 1200);

      }

      // ❌ FAILED
      else {

        setMessage(
          "❌ " + (data.message || "Failed to save")
        );

      }

    } catch (error) {

      console.log(error);

      setMessage("❌ Cannot connect to server");

    }

    setLoading(false);

  };

  return (

    <div className="modal-overlay">

      <div className="profile-box">

        {/* Top Image */}

        <div className="profile-image">

          <img
            src={pop_u1}
            alt="Profile Setup"
          />

        </div>

        <h2>
          Complete Your Profile
        </h2>

        <p className="subtitle">

          Fill your profile to start learning and sharing skills.

        </p>

        <form onSubmit={handleSubmit}>

          <div className="grid">

            {/* LEFT SIDE */}

            <div className="section">

              <h3>
                Basic Info
              </h3>

              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <input
                type="text"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
              />

              <input
                type="text"
                name="location"
                placeholder="City, Country"
                value={formData.location}
                onChange={handleChange}
              />

              <textarea
                name="bio"
                placeholder="Short Bio"
                maxLength="300"
                value={formData.bio}
                onChange={handleChange}
              />

              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
              >

                <option value="Learner">
                  Learner
                </option>

                <option value="Skill Provider">
                  Skill Provider
                </option>

                <option value="Both">
                  Both
                </option>

              </select>

            </div>

            {/* RIGHT SIDE */}

            <div className="section">

              <h3>
                Skill Info
              </h3>

              <input
                type="text"
                name="skills"
                placeholder="Skills (JavaScript, React...)"
                value={formData.skills}
                onChange={handleChange}
              />

              <select
                name="experience"
                value={formData.experience}
                onChange={handleChange}
              >

                <option>
                  Beginner
                </option>

                <option>
                  Intermediate
                </option>

                <option>
                  Advanced
                </option>

              </select>

              <div className="switch">

                <label className="switch-label">

                  <input
                    type="checkbox"
                    name="paidSessions"
                    checked={formData.paidSessions}
                    onChange={handleChange}
                  />

                  Offer Paid Sessions

                </label>

              </div>

              <input
                type="number"
                name="price"
                placeholder="Price per hour"
                value={formData.price}
                onChange={handleChange}
                disabled={!formData.paidSessions}
              />

            </div>

          </div>

          {/* SAVE BUTTON */}

          <div className="buttons-center">

            <button
              type="submit"
              className="save"
              disabled={loading}
            >

              {loading
                ? "Saving..."
                : "Save Profile"}

            </button>

          </div>

        </form>

        {message && (

          <p className="message">

            {message}

          </p>

        )}

      </div>

    </div>

  );

};

export default FirstTimeSetup;