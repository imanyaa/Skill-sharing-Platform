import React, { useState, useEffect } from "react";
import "./dashboard.css";
import heroImg from "../assets/skill sharing web.png";
import {
  FaHome,
  FaUser,
  FaBook,
  FaVideo,
  FaUsers,
  FaCertificate,
  FaSearch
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
  const [progress, setProgress] = useState(0);
  const [streak, setStreak] = useState(0);
  const [showFirstTimeSetup, setShowFirstTimeSetup] = useState(false);

  const [videos, setVideos] = useState([]);
  const [filteredVideos, setFilteredVideos] = useState([]);
  const [search, setSearch] = useState("");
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
        setFilteredVideos(data);

        setProgress(Math.min(100, data.length * 10));
        setStreak(data.length);

      } catch (err) {
        console.error(err);
      }
    };
    fetchVideos();
  }, []);

  useEffect(() => {
    const filtered = videos.filter((v) =>
      v.title.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredVideos(filtered);
  }, [search, videos]);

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
            <div
              className="search-box"
              style={{
                width: "100%",
                maxWidth: "500px",
                margin: "auto"
              }}
            >
              <FaSearch />
              <input
                type="text"
                placeholder="Search videos, courses..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        )}

        {/* ✅ IMPROVED HERO */}
        {isDashboardHome && (
          <div className="hero" style={{ backgroundImage: `url(${heroImg})` }}>
            
            <div className="hero-left">
              <h2 className="brand">SkillHub</h2>

              <h1>
                Learn, Share & Grow 
              </h1>

              <p>
                Welcome back, {username || "Learner"} 👋
              </p>

              <div className="hero-stats">
                <span>🔥 {streak} day streak</span>
                <span>📈 {progress}% progress</span>
              </div>
            </div>

          </div>
        )}

        {!isDashboardHome && <Outlet />}

        {/* VIDEOS */}
        {isDashboardHome && (
          <section className="recommendations">
            <h2>Recommended videos</h2>

            <div className="video-grid">
              {filteredVideos.length > 0 ? (
                filteredVideos.map((video) => (
                  <div
                    key={video._id}
                    className="video-card"
                    onClick={() => setSelectedVideo(video)}
                  >
                    <div className="video-thumb">
                      <video
                        src={video.videoUrl}
                        muted
                        preload="metadata"
                        onMouseOver={e => e.target.play()}
                        onMouseOut={e => {
                          e.target.pause();
                          e.target.currentTime = 0;
                        }}
                      />
                    </div>

                    <div className="video-info">
                      <h4>{video.title}</h4>
                    </div>
                  </div>
                ))
              ) : (
                <p>No videos found</p>
              )}
            </div>
          </section>
        )}

        {/* VIDEO PLAYER */}
        {selectedVideo && (
          <div
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              background: "#0f0f0f",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              zIndex: 9999
            }}
            onClick={() => setSelectedVideo(null)}
          >
            <div
              style={{
                width: "80%",
                maxWidth: "900px"
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <video
                src={selectedVideo.videoUrl}
                controls
                autoPlay
                style={{
                  width: "100%",
                  borderRadius: "10px",
                  background: "black"
                }}
              />

              <div style={{ color: "white", marginTop: "10px" }}>
                <h3>{selectedVideo.title}</h3>
                <p>{selectedVideo.description}</p>
              </div>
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