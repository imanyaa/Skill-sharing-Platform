import React, { useState, useEffect } from "react";
import "./dashboard.css";
import heroImg from "../assets/2.png";
import {
  FaHome,
  FaUser,
  FaBook,
  FaVideo,
  FaUsers,
  FaCertificate,
  FaSearch,
  FaPlay
} from "react-icons/fa";
import { useNavigate, Outlet, useLocation } from "react-router-dom";
import { signOut, onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase";
import FirstTimeSetup from "./FirstTimeSetup";

const navItems = [
  { label: "Dashboard", icon: FaHome, path: "/dashboard" },
  { label: "Profile", icon: FaUser, path: "/dashboard/profile" },
  { label: "My Learning", icon: FaBook, path: "/dashboard/my-learning" },
  { label: "Library", icon: FaBook, path: "/dashboard/library" },
  { label: "Live", icon: FaVideo, path: "/dashboard/live" },
  { label: "Groups", icon: FaUsers, path: "/dashboard/groups" },
  { label: "Courses", icon: FaCertificate, path: "/dashboard/certificates" }
];

export default function Dashboard() {
  const navigate = useNavigate();
  const location = useLocation();

  const [username, setUsername] = useState("");
  const [progress] = useState(72);
  const [streak] = useState(12);
  const [showFirstTimeSetup, setShowFirstTimeSetup] = useState(false);

  const [videos, setVideos] = useState([]);
  const [selectedVideo, setSelectedVideo] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        const name = user.email.split("@")[0];
        setUsername(name.charAt(0).toUpperCase() + name.slice(1));
      }
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/videos");
        const data = await res.json();
        setVideos(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchVideos();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/");
  };

  const isDashboardHome = location.pathname === "/dashboard";

  return (
    <div className="dashboard">

      {/* SIDEBAR */}
      <div className="sidebar">
        <h2 className="logo">SkillHub</h2>

        <ul>
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <li
                key={item.label}
                onClick={() => navigate(item.path)}
                className={location.pathname === item.path ? "active" : ""}
              >
                <Icon /> {item.label}
              </li>
            );
          })}
        </ul>

        <button className="logout" onClick={handleLogout}>
          Logout
        </button>
      </div>

      {/* MAIN */}
      <div className="main">

        {isDashboardHome && (
          <div className="topbar">
            <div className="search-box">
              <FaSearch />
              <input type="text" placeholder="Search videos, courses..." />
            </div>
          </div>
        )}

        {/* HERO */}
        {isDashboardHome && (
          <div className="hero" style={{ backgroundImage: `url(${heroImg})` }}>
            <div className="hero-overlay"></div>

            <div className="hero-content">
              <h1>Welcome back, {username || "Learner"}</h1>
              <p>🔥 {streak} days • {progress}% progress</p>
            </div>
          </div>
        )}

        {!isDashboardHome && <Outlet />}

        {/* VIDEOS */}
        {isDashboardHome && (
          <section className="recommendations">
            <h2>Recommended videos</h2>

            <div className="video-grid">
              {videos.length > 0 ? (
                videos.map((video) => (
                  <div
                    key={video._id}
                    className="video-card"
                    onClick={() => setSelectedVideo(video)}
                  >
                    <div className="video-thumb">
                      <img
                        src={`http://localhost:5000/${video.thumbnail}`}
                        alt="thumb"
                        onError={(e) =>
                          (e.target.src =
                            "https://via.placeholder.com/300x180")
                        }
                      />
                      <div className="play-btn">
                        <FaPlay />
                      </div>
                    </div>

                    <div className="video-info">
                      <h4>{video.title}</h4>
                    </div>
                  </div>
                ))
              ) : (
                <p>No videos available</p>
              )}
            </div>
          </section>
        )}

        {/* VIDEO MODAL */}
        {selectedVideo && (
          <div
            className="video-modal"
            onClick={() => setSelectedVideo(null)}
          >
            <div
              className="video-modal-content"
              onClick={(e) => e.stopPropagation()}
            >
              <video
                src={`http://localhost:5000/${selectedVideo.videoUrl}`}
                controls
                autoPlay
              />
            </div>
          </div>
        )}
      </div>

      {showFirstTimeSetup && (
        <FirstTimeSetup onClose={() => setShowFirstTimeSetup(false)} />
      )}
    </div>
  );
}