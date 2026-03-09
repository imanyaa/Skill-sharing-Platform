import React, { useState, useEffect } from "react";
import "./dashboard.css";
import {
  FaHome,
  FaUser,
  FaBook,
  FaVideo,
  FaUsers,
  FaCertificate,
  FaFire
} from "react-icons/fa";
import { useNavigate, Outlet, useLocation } from "react-router-dom";
import { signOut, onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase";
import FirstTimeSetup from "./FirstTimeSetup";

export default function Dashboard() {

  const navigate = useNavigate();
  const location = useLocation();

  const [username, setUsername] = useState("");
  const [showFirstTimeSetup, setShowFirstTimeSetup] = useState(false);

  useEffect(() => {

    const unsubscribe = onAuthStateChanged(auth, (user) => {

      if (user) {

        const name = user.email.split("@")[0];
        setUsername(name);

        const firstLogin = localStorage.getItem("firstLogin_" + user.email);

        if (!firstLogin) {

          localStorage.setItem("firstLogin_" + user.email, "true");

          setShowFirstTimeSetup(true);

        }

      }

    });

    return () => unsubscribe();

  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/");
  };

  const isDashboardHome = location.pathname === "/dashboard";

  return (
    <div className="dashboard">

      {/* Sidebar */}
      <div className="sidebar">
        <h2 className="logo">SkillHub</h2>

        <ul>
          <li
            onClick={() => navigate("/dashboard")}
            className={location.pathname === "/dashboard" ? "active" : ""}
          ><FaHome /> Dashboard</li>

          <li
            onClick={() => navigate("/dashboard/profile")}
            className={location.pathname === "/dashboard/profile" ? "active" : ""}
          ><FaUser /> Profile</li>

          <li
            onClick={() => navigate("/dashboard/library")}
            className={location.pathname === "/dashboard/library" ? "active" : ""}
          ><FaBook /> Content Library</li>

          <li
            onClick={() => navigate("/dashboard/live")}
            className={location.pathname === "/dashboard/live" ? "active" : ""}
          ><FaVideo /> Live Sessions</li>

          <li
            onClick={() => navigate("/dashboard/groups")}
            className={location.pathname === "/dashboard/groups" ? "active" : ""}
          ><FaUsers /> Groups</li>

          <li
            onClick={() => navigate("/dashboard/certificates")}
            className={location.pathname === "/dashboard/certificates" ? "active" : ""}
          ><FaCertificate /> Certificates</li>
        </ul>

        <button className="logout" onClick={handleLogout}>Logout</button>
      </div>

      {/* Main */}
      <div className="main">

        {/* Top Bar */}
        <div className="topbar">
          <div className="profile">
            {username ? username.charAt(0).toUpperCase() : ""}
          </div>
        </div>

        {/* Other Pages Render Here */}
        {!isDashboardHome && <Outlet />}

        {/* Dashboard Home Content */}
        {isDashboardHome && (
        <>
        {/* Welcome Card */}
        <div className="welcome">
          <div>
            <h2>Welcome back, {username} 👋</h2>
            <p>Continue building your future today.</p>

            <div className="progress">
              <div className="progress-bar"></div>
            </div>
          </div>

          <div className="streak">
            <FaFire /> 12 Day Streak
          </div>
        </div>

        {/* Stats */}
        <div className="stats">

          <div className="card">
            <h3>Groups Joined</h3>
            <p>6</p>
          </div>

          <div className="card">
            <h3>Videos Uploaded</h3>
            <p>12</p>
          </div>

          <div className="card">
            <h3>PDFs Uploaded</h3>
            <p>8</p>
          </div>

          <div className="card premium">
            <h3>Premium Member</h3>
          </div>

        </div>

        {/* Middle Section */}
        <div className="middle">

          {/* Continue Learning */}
          <div className="learning">
            <h3>Continue Learning</h3>

            <div className="course">
              <div className="circle">4</div>

              <div>
                <h4>Web Development Certificate Course</h4>
                <div className="course-progress"></div>
                <button>Resume Course</button>
              </div>
            </div>

            <div className="live">
              Next Live Session: React Fundamentals
              <button>Join Now</button>
            </div>

          </div>

          {/* Activity */}
          <div className="activity">
            <h3>Your Activity</h3>

            <ul>
              <li onClick={()=>navigate("/upload-video")}>
                Upload Video – Intro to JavaScript
              </li>

              <li onClick={()=>navigate("/upload-pdf")}>
                Upload PDF – Advanced HTML Guide
              </li>

              <li onClick={()=>navigate("/dashboard/groups")}>
                Joined Group – Full Stack Developers
              </li>
            </ul>

          </div>

        </div>

        {/* Bottom */}
        <div className="bottom">

          <div className="groups">
            <h3>My Groups</h3>

            <div className="group-card">JavaScript Enthusiasts</div>
            <div className="group-card">React Developers</div>

          </div>

          <div className="videos">
            <h3>Videos You Uploaded</h3>

            <div className="video-card">
              <div className="thumbnail"></div>
              <p>Intro to JavaScript</p>
            </div>

            <div className="video-card">
              <div className="thumbnail"></div>
              <p>React Hooks Explained</p>
            </div>

          </div>

        </div>
        </>
        )}

      </div>

      {/* First Time Setup Popup */}
      {showFirstTimeSetup && (
        <FirstTimeSetup onClose={() => setShowFirstTimeSetup(false)} />
      )}

    </div>
  );
}