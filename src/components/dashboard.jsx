import React, { useState, useEffect } from "react";
import { signOut, onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";
import FirstTimeSetup from "./FirstTimeSetup";
import "./dashboard.css";

const Dashboard = () => {
  const [activePage, setActivePage] = useState("dashboard");
  const [darkMode, setDarkMode] = useState(false);
  const [showSetup, setShowSetup] = useState(false);
  const [userName, setUserName] = useState(""); // ✅ Added
  const navigate = useNavigate();

  // Dark mode
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [darkMode]);

  // ✅ FIRST LOGIN CHECK + LOAD USER NAME
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) return;

      // Load saved name
      const savedName = localStorage.getItem("userName_" + user.email);
      if (savedName) {
        setUserName(savedName);
      }

      // First login popup check
      const firstLogin = localStorage.getItem(
        "firstLogin_" + user.email
      );

      if (firstLogin === "true") {
        setShowSetup(true);
        localStorage.removeItem("firstLogin_" + user.email);
      }
    });

    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/");
    } catch (error) {
      console.log(error);
    }
  };

  const renderContent = () => {
    switch (activePage) {
      case "dashboard":
        return (
          <div className="hero">
            <h1>Welcome back, {userName || "User"} 👋</h1> {/* ✅ Dynamic name */}
            <p>Continue building your future today.</p>
          </div>
        );
      case "profile":
        return <h2 className="page-title">Your Profile</h2>;
      case "library":
        return <h2 className="page-title">Your Library</h2>;
      case "live":
        return <h2 className="page-title">Live Sessions</h2>;
      case "groups":
        return <h2 className="page-title">Your Groups</h2>;
      case "reviews":
        return <h2 className="page-title">User Reviews</h2>;
      default:
        return null;
    }
  };

  return (
    <>
      {showSetup && (
        <FirstTimeSetup onClose={() => setShowSetup(false)} />
      )}

      <div className="dashboard">
        {/* Sidebar */}
        <div className="sidebar">
          <div>
            <h2 className="logo">SkillHub</h2>
            <ul>
              <li
                className={activePage === "dashboard" ? "active" : ""}
                onClick={() => setActivePage("dashboard")}
              >
                Dashboard
              </li>
              <li
                className={activePage === "profile" ? "active" : ""}
                onClick={() => setActivePage("profile")}
              >
                Profile
              </li>
              <li
                className={activePage === "library" ? "active" : ""}
                onClick={() => setActivePage("library")}
              >
                Library
              </li>
              <li
                className={activePage === "live" ? "active" : ""}
                onClick={() => setActivePage("live")}
              >
                Live
              </li>
              <li
                className={activePage === "groups" ? "active" : ""}
                onClick={() => setActivePage("groups")}
              >
                Groups
              </li>
              <li
                className={activePage === "reviews" ? "active" : ""}
                onClick={() => setActivePage("reviews")}
              >
                Reviews
              </li>
            </ul>
          </div>

          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>

        <div className="main">
          <div className="topbar">
            <div className="search">
              <span>🔍</span>
              <input type="text" placeholder="Search anything..." />
            </div>

            <div className="top-actions">
              <div className="toggle" onClick={() => setDarkMode(!darkMode)}>
                {darkMode ? "🌙" : "☀️"}
              </div>
              <div className="avatar-small">
                {userName ? userName.charAt(0).toUpperCase() : "U"}
              </div>
            </div>
          </div>

          <div className="content">{renderContent()}</div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;