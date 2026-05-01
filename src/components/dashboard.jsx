import React, { useState, useEffect } from "react";
import "./dashboard.css";
import axios from "axios";

import hero1 from "../assets/sty.png";
import hero2 from "../assets/y.png";

import {
  FaSearch,
  FaBell,
  FaBook,
  FaVideo,
  FaUsers,
  FaChartLine,
  FaTrophy,
  FaFolderOpen,
  FaCalendarAlt,
  FaUser,
  FaPlay
} from "react-icons/fa";

import { motion } from "framer-motion";
import { useNavigate, Outlet, useLocation } from "react-router-dom";
import { signOut, onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase";

export default function Dashboard() {

  const navigate = useNavigate();
  const location = useLocation();

  const [username, setUsername] = useState("");
  const [progress, setProgress] = useState(0);
  const [streak, setStreak] = useState(0);

  const [videos, setVideos] = useState([]);
  const [filteredVideos, setFilteredVideos] = useState([]);
  const [courses, setCourses] = useState([]);

  const [search, setSearch] = useState("");
  const [selectedVideo, setSelectedVideo] = useState(null);

  // HERO IMAGE SLIDER

  const heroImages = [hero1, hero2];
  const [currentHero, setCurrentHero] = useState(0);

  useEffect(() => {

    const interval = setInterval(() => {

      setCurrentHero((prev) =>
        prev === heroImages.length - 1 ? 0 : prev + 1
      );

    }, 4000);

    return () => clearInterval(interval);

  }, []);

  useEffect(() => {

    const unsub = onAuthStateChanged(auth, (user) => {

      if (user) {

        setUsername(user.email.split("@")[0]);

        fetch(`http://localhost:5000/api/user/stats/${user.uid}`)
          .then((res) => res.json())
          .then((data) => {

            setProgress(data.progress || 0);
            setStreak(data.streak || 0);

          })
          .catch(() => {

            setProgress(65);
            setStreak(7);

          });

        axios.get("http://localhost:5000/api/videos")
          .then(res => {

            setVideos(res.data);
            setFilteredVideos(res.data);

          });

        axios.get("http://localhost:5000/api/courses")
          .then(res => setCourses(res.data))
          .catch(err => console.log(err));
      }

    });

    return () => unsub();

  }, []);

  useEffect(() => {

    const filtered = videos.filter(v =>
      v.title.toLowerCase().includes(search.toLowerCase())
    );

    setFilteredVideos(filtered);

  }, [search, videos]);

  const isHome = location.pathname === "/dashboard";

  return (

    <div className="app">

      {/* NAVBAR */}

      <div className="navbar">

        <div className="container nav-flex">

          <h2
            className="logo"
            onClick={() => navigate("/dashboard")}
          >
            SkillHub
          </h2>

          <ul className="nav-links">

            <li onClick={() => navigate("/dashboard")}>
              Dashboard
            </li>

            <li onClick={() => navigate("/dashboard/my-learning")}>
              My Learning
            </li>

            <li onClick={() => navigate("/dashboard/library")}>
              Library
            </li>

            <li onClick={() => navigate("/dashboard/courses")}>
              Courses
            </li>

            <li onClick={() => navigate("/dashboard/live")}>
              Live
            </li>

            <li onClick={() => navigate("/dashboard/groups")}>
              Groups
            </li>

            <li onClick={() => navigate("/dashboard/profile")}>
              Profile
            </li>

          </ul>

          <div className="nav-right">

            <div className="search">

              <FaSearch />

              <input
                placeholder="Search videos..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

            </div>

            <div className="notification">

              <FaBell />

              <span className="badge">
                3
              </span>

            </div>

            {/* PROFILE ICON */}

            <div
              className="profile-icon"
              onClick={() => navigate("/dashboard/profile")}
            >
              <FaUser />
            </div>

            <button
              className="logout"
              onClick={() => {

                signOut(auth);
                navigate("/");

              }}
            >
              Logout
            </button>

          </div>

        </div>

      </div>

      {isHome && (

        <>

          {/* HERO SECTION */}

          <div className="hero-full">

            <div className="container hero-container">

              <motion.div
                className="hero-modern"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                style={{
                  backgroundImage: `
                    linear-gradient(
                      90deg,
                      rgba(10,10,20,0.82) 0%,
                      rgba(10,10,20,0.72) 35%,
                      rgba(10,10,20,0.2) 70%,
                      rgba(10,10,20,0.05) 100%
                    ),
                    url(${heroImages[currentHero]})
                  `
                }}
              >

                {/* LEFT CONTENT */}

                <div className="hero-left">

                  <span className="hero-tag">
                    🚀 Online Learning Platform
                  </span>

                  <motion.h1
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1 }}
                    className="hero-title"
                  >

                    {"Learn, Grow & Master Skills with SkillHub"
                      .split("")
                      .map((char, index) => (

                        <motion.span
                          key={index}
                          initial={{
                            opacity: 0,
                            y: 50
                          }}
                          animate={{
                            opacity: 1,
                            y: 0
                          }}
                          transition={{
                            delay: index * 0.03,
                            duration: 0.5
                          }}
                          style={{
                            display: "inline-block",
                            whiteSpace: "pre"
                          }}
                        >
                          {char}
                        </motion.span>

                      ))}

                  </motion.h1>

                  <p className="hero-sub">

                    Welcome back, {username}. Continue your learning
                    journey and achieve your goals with interactive
                    courses and live sessions.

                  </p>

                  <div className="hero-stats">

                    <div className="hero-box">
                      🔥 {streak} Day Streak
                    </div>

                    <div className="hero-progress">

                      <div className="progress-top">

                        <p>Course Progress</p>

                        <span>{progress}%</span>

                      </div>

                      <div className="progress-bar">

                        <div
                          className="progress-fill"
                          style={{ width: `${progress}%` }}
                        />

                      </div>

                    </div>

                  </div>

                </div>

              </motion.div>

            </div>

          </div>

          {/* RECOMMENDED VIDEOS */}

          <div className="container video-section">

            <h2 className="video-title">
              Recommended Videos
            </h2>

            <div className="video-grid">

              {filteredVideos.map((video) => (

                <div
                  key={video._id}
                  className="video-card"
                  onClick={() => setSelectedVideo(video)}
                >

                  <div className="thumbnail">

                    <video
                      src={video.videoUrl}
                      muted
                      preload="metadata"
                    />

                    <div className="play-overlay">
                      <FaPlay />
                    </div>

                  </div>

                  <p>{video.title}</p>

                </div>

              ))}

            </div>

          </div>

         {/* RECOMMENDED COURSES */}

<div className="container video-section">

  <h2 className="video-title">
    Recommended Courses
  </h2>

  <div className="video-grid">

    {courses.map((course) => {

      const firstVideo =
        course.videos &&
        course.videos.length > 0
          ? course.videos[0].url
          : null;

      return (

        <div
          key={course._id}
          className="video-card"
          onClick={() =>
            setSelectedVideo({
              videoUrl: firstVideo,
              title: course.title
            })
          }
        >

          <div className="thumbnail">

            {firstVideo ? (

              <video
                src={firstVideo}
                muted
                preload="metadata"
              />

            ) : (

              <img
                src={
                  course.thumbnail ||
                  "https://via.placeholder.com/300"
                }
                alt="course"
              />

            )}

            <div className="play-overlay">
              <FaPlay />
            </div>

          </div>

          <p>{course.title}</p>

        </div>

      );

    })}

  </div>

</div>
          {/* VIDEO PLAYER */}

          {selectedVideo && (

            <div
              className="video-modal"
              onClick={() => setSelectedVideo(null)}
            >

              <div
                className="video-content"
                onClick={(e) => e.stopPropagation()}
              >

                <video
                  src={selectedVideo.videoUrl}
                  controls
                  autoPlay
                  className="main-video"
                />

              </div>

            </div>

          )}

          {/* FEATURES */}

          <motion.div
            className="container features-section"
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.8 }}
          >

            <motion.h2
              className="main-title"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 0.7 }}
            >
              Explore What <span>SkillHub</span> Offers
            </motion.h2>

            <div className="features-grid-modern">

              <motion.div
                className="feature-card-modern"
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ delay: 0.1, duration: 0.6 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="icon-box blue">
                  <FaBook />
                </div>

                <div>
                  <h3>Courses</h3>
                  <p>
                    Explore thousands of expert courses across multiple domains.
                  </p>
                </div>
              </motion.div>

              <motion.div
                className="feature-card-modern"
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="icon-box red">
                  <FaVideo />
                </div>

                <div>
                  <h3>Live Sessions</h3>
                  <p>
                    Join real-time interactive sessions.
                  </p>
                </div>
              </motion.div>

              <motion.div
                className="feature-card-modern"
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="icon-box green">
                  <FaUsers />
                </div>

                <div>
                  <h3>Groups</h3>
                  <p>
                    Connect and collaborate.
                  </p>
                </div>
              </motion.div>

              <motion.div
                className="feature-card-modern"
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="icon-box orange">
                  <FaChartLine />
                </div>

                <div>
                  <h3>Track Learning</h3>
                  <p>
                    Monitor progress daily.
                  </p>
                </div>
              </motion.div>

              <motion.div
                className="feature-card-modern"
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="icon-box purple">
                  <FaBook />
                </div>

                <div>
                  <h3>My Learning</h3>
                  <p>
                    Continue courses anytime.
                  </p>
                </div>
              </motion.div>

              <motion.div
                className="feature-card-modern"
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="icon-box pink">
                  <FaTrophy />
                </div>

                <div>
                  <h3>Achievements</h3>
                  <p>
                    Earn badges.
                  </p>
                </div>
              </motion.div>

              <motion.div
                className="feature-card-modern"
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ delay: 0.7, duration: 0.6 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="icon-box cyan">
                  <FaFolderOpen />
                </div>

                <div>
                  <h3>Library</h3>
                  <p>
                    Access materials.
                  </p>
                </div>
              </motion.div>

              <motion.div
                className="feature-card-modern"
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ delay: 0.8, duration: 0.6 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="icon-box yellow">
                  <FaCalendarAlt />
                </div>

                <div>
                  <h3>Events</h3>
                  <p>
                    Stay updated.
                  </p>
                </div>
              </motion.div>

              <motion.div
                className="feature-card-modern"
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ delay: 0.9, duration: 0.6 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="icon-box indigo">
                  <FaUser />
                </div>

                <div>
                  <h3>Profile</h3>
                  <p>
                    Manage account.
                  </p>
                </div>
              </motion.div>

            </div>

          </motion.div>
          {/* ================= FEEDBACK / REVIEWS ================= */}

<motion.div
  className="container reviews-section"
  initial={{ opacity: 0, y: 80 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: false, amount: 0.2 }}
  transition={{ duration: 0.8 }}
>

  <h2 className="reviews-title">
    Student <span>Feedback & Reviews</span>
  </h2>

  <p className="reviews-subtitle">
    Hear what our learners say about SkillHub learning experience
  </p>

  <div className="reviews-grid">

    {/* REVIEW 1 */}

    <motion.div
      className="review-card"
      whileHover={{ y: -8 }}
    >

      <div className="review-top">

        <div className="review-avatar">
          A
        </div>

        <div>

          <h3>Amal Perera</h3>

          <div className="review-stars">
            ★★★★★
          </div>

        </div>

      </div>

      <p>
        SkillHub completely changed my learning experience.
        The courses are modern, interactive and very easy
        to understand.
      </p>

    </motion.div>

    {/* REVIEW 2 */}

    <motion.div
      className="review-card"
      whileHover={{ y: -8 }}
    >

      <div className="review-top">

        <div className="review-avatar purple">
          S
        </div>

        <div>

          <h3>Sanduni Silva</h3>

          <div className="review-stars">
            ★★★★★
          </div>

        </div>

      </div>

      <p>
        I improved my frontend development skills using
        SkillHub courses. The UI and learning system are amazing.
      </p>

    </motion.div>

    {/* REVIEW 3 */}

    <motion.div
      className="review-card"
      whileHover={{ y: -8 }}
    >

      <div className="review-top">

        <div className="review-avatar blue">
          K
        </div>

        <div>

          <h3>Kavindu Jayasuriya</h3>

          <div className="review-stars">
            ★★★★★
          </div>

        </div>

      </div>

      <p>
        The live sessions and video lessons helped me
        understand difficult concepts very quickly.
      </p>

    </motion.div>

  </div>

</motion.div>

          {/* FOOTER */}

          <div className="footer">

            <div className="container footer-container">

              <div className="footer-col">

                <h2 className="footer-logo">
                  SkillHub
                </h2>

                <p className="footer-text">
                  Learn modern skills through interactive
                  courses, live sessions and expert guidance.
                </p>

              </div>

              <div className="footer-col">

                <h3>Quick Links</h3>

                <p onClick={() => navigate("/dashboard")}>
                  Dashboard
                </p>

                <p onClick={() => navigate("/dashboard/courses")}>
                  Courses
                </p>

                <p onClick={() => navigate("/dashboard/live")}>
                  Live Classes
                </p>

                <p onClick={() => navigate("/dashboard/groups")}>
                  Groups
                </p>

                <p onClick={() => navigate("/dashboard/profile")}>
                  Profile
                </p>

              </div>

              <div className="footer-col">

                <h3>Contact Us</h3>

                <p>Email: support@skillhub.com</p>

                <p>Phone: +94 71 234 5678</p>

                <p>Sri Lanka</p>

                <div className="footer-socials">

                  <div>
                    <FaUsers />
                  </div>

                  <div>
                    <FaVideo />
                  </div>

                  <div>
                    <FaBell />
                  </div>

                </div>

              </div>

            </div>

            <div className="footer-bottom">

              © 2026 SkillHub. All Rights Reserved.

            </div>

          </div>

        </>

      )}

      {!isHome && (

        <div className="container">
          <Outlet />
        </div>

      )}

    </div>

  );

}