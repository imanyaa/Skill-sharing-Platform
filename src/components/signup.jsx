import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import "./signup.css";
import bgImage from "../assets/ss.png";
import FirstTimeSetup from "./FirstTimeSetup";

const SignUpPage = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [showFirstTimeSetup, setShowFirstTimeSetup] = useState(false);

  const handleSignUp = async () => {
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
localStorage.setItem("userEmail", email);
      alert("Account created successfully!");

      // Show profile setup modal before going to dashboard
      setShowFirstTimeSetup(true);

    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="signup-container">
      {/* SIGNUP CARD - LEFT SIDE */}
      <div className="signup-card">
        <h1>Create Account</h1>
        <p className="subtitle">Join us and start your journey</p>

        {error && (
          <p style={{ color: "red", marginBottom: "15px" }}>
            {error}
          </p>
        )}

        <div className="input-group">
          <label>Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Confirm Password</label>
          <input
            type="password"
            placeholder="Confirm your password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        </div>

        <button className="signup-btn" onClick={handleSignUp}>
          Sign Up
        </button>

        <div className="signin-text">
          Already have an account?{" "}
          <span onClick={() => navigate("/")}>Sign In</span>
        </div>
      </div>

      {/* IMAGE - RIGHT SIDE */}
      <div className="right-section">
        <img
          src={bgImage}
          alt="Learning Illustration"
          className="right-image"
        />
      </div>

      {showFirstTimeSetup && (
        <FirstTimeSetup onClose={() => setShowFirstTimeSetup(false)} />
      )}
    </div>
  );
};

export default SignUpPage;