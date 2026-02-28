import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  signInWithPopup,
  GoogleAuthProvider,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { auth } from "../firebase";
import "./home.css";
import heroImg from "../assets/ss.png";

const Home = () => {
  const navigate = useNavigate();
  const provider = new GoogleAuthProvider();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleEmailLogin = async () => {
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      const uid = userCredential.user.uid;

      // 🔥 ADD THIS
      console.log("Logged in UID (Email Login):", uid);

      // Fetch user role from backend using UID
      const response = await fetch(
        `http://localhost:5000/api/users/${uid}`
      );

      const userData = await response.json();
      console.log("User Data From Backend:", userData);

      if (userData.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/dashboard");
      }

      alert("Login Successful!");
    } catch (error) {
      console.error("Login Error:", error.message);
      alert(error.message);
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      const result = await signInWithPopup(auth, provider);

      const uid = result.user.uid;

      // 🔥 ADD THIS
      console.log("Logged in UID (Google):", uid);

      // Fetch user role from backend using UID
      const response = await fetch(
        `http://localhost:5000/api/users/${uid}`
      );

      const userData = await response.json();
      console.log("User Data From Backend:", userData);

      if (userData.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/dashboard");
      }

      alert("Login Successful!");
    } catch (error) {
      console.error("Google Sign-In Error:", error.message);
      alert(error.message);
    }
  };

  return (
    <div className="home-container">

      <div className="left-section">
        <img src={heroImg} alt="Learning" className="left-image" />
      </div>

      <div className="login-card">
        <h1>Welcome Back!</h1>
        <p className="subtitle">Sign in to your account</p>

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

        <button className="signin-btn" onClick={handleEmailLogin}>
          Sign In
        </button>

        <div className="divider">Or continue with</div>

        <div className="google-btn" onClick={handleGoogleSignIn}>
          <img
            src="https://cdn-icons-png.flaticon.com/512/281/281764.png"
            alt="Google"
          />
        </div>

        <div className="signup-text">
          Don't have an account?{" "}
          <span onClick={() => navigate("/signup")}>Sign Up</span>
        </div>
      </div>
    </div>
  );
};

export default Home;