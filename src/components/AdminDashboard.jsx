import React, { useState, useEffect } from "react";
import axios from "axios";
import "./AdminDashboard.css";
import {
  FaHome,
  FaUsers,
  FaVideo,
  FaBook,
  FaTrash,
  FaPlus
} from "react-icons/fa";

function AdminDashboard() {
  const [active, setActive] = useState("Dashboard");

  const [users, setUsers] = useState([]);
  const [videos, setVideos] = useState([]);
  const [courses, setCourses] = useState([]);

  const [selectedUser, setSelectedUser] = useState(null);
  const [selectedCourse, setSelectedCourse] = useState(null);

  const [deleteCourseId, setDeleteCourseId] = useState(null);
  const [deleteVideoId, setDeleteVideoId] = useState(null);

  const [showVideoModal, setShowVideoModal] = useState(false);
  const [showCourseModal, setShowCourseModal] = useState(false);

  const [videoData, setVideoData] = useState({});

  const [courseData, setCourseData] = useState({
    title: "",
    description: "",
    files: []
  });

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    const [u, v, c] = await Promise.all([
      axios.get("http://localhost:5000/api/profile"),
      axios.get("http://localhost:5000/api/videos"),
      axios.get("http://localhost:5000/api/courses")
    ]);

    setUsers(u.data || []);
    setVideos(v.data || []);
    setCourses(c.data || []);
  };

  /* DELETE USER */
  const deleteUser = async (id) => {
    await axios.delete(`http://localhost:5000/api/profile/${id}`);
    setSelectedUser(null);
    fetchAll();
  };

  /* DELETE VIDEO */
  const confirmDeleteVideo = async () => {
    await axios.delete(`http://localhost:5000/api/videos/${deleteVideoId}`);
    setDeleteVideoId(null);
    fetchAll();
  };

  /* DELETE COURSE */
  const confirmDeleteCourse = async () => {
    await axios.delete(`http://localhost:5000/api/courses/${deleteCourseId}`);
    setDeleteCourseId(null);
    fetchAll();
  };

  /* UPLOAD SINGLE VIDEO */
  const uploadVideo = async () => {
    const formData = new FormData();

    formData.append("title", videoData.title);
    formData.append("video", videoData.file);

    await axios.post(
      "http://localhost:5000/api/videos/upload",
      formData
    );

    setShowVideoModal(false);

    setVideoData({});

    fetchAll();
  };

  /* UPLOAD COURSE WITH MULTIPLE VIDEOS */
  const uploadCourse = async () => {
    try {

      if (courseData.files.length < 1) {
        alert("Please select videos");
        return;
      }

      const formData = new FormData();

      formData.append("title", courseData.title);
      formData.append("description", courseData.description);

      // ✅ MULTIPLE VIDEO FILES
      courseData.files.forEach((file) => {
        formData.append("videos", file);
      });

      console.log("FILES:", courseData.files);

      await axios.post(
        "http://localhost:5000/api/courses",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data"
          }
        }
      );

      alert("Course Created Successfully ✅");

      setShowCourseModal(false);

      setCourseData({
        title: "",
        description: "",
        files: []
      });

      fetchAll();

    } catch (error) {
      console.log(error);
      alert("Upload Failed ❌");
    }
  };

  return (
    <div className="dashboard">

      {/* SIDEBAR */}
      <div className="sidebar">

        <h2>SkillHub</h2>

        <div
          onClick={() => setActive("Dashboard")}
          className={active === "Dashboard" ? "active" : ""}
        >
          <FaHome /> Dashboard
        </div>

        <div
          onClick={() => setActive("Users")}
          className={active === "Users" ? "active" : ""}
        >
          <FaUsers /> Users
        </div>

        <div
          onClick={() => setActive("Videos")}
          className={active === "Videos" ? "active" : ""}
        >
          <FaVideo /> Videos
        </div>

        <div
          onClick={() => setActive("Courses")}
          className={active === "Courses" ? "active" : ""}
        >
          <FaBook /> Courses
        </div>

      </div>

      {/* MAIN */}
      <div className="main">

        <div className="hero">
          <h1>Admin Dashboard</h1>
          <p>Manage users, videos & courses</p>
        </div>

        {/* DASHBOARD */}
        {active === "Dashboard" && (
          <>
            <h3>Latest Videos</h3>

            <div className="video-grid">
              {videos.slice(0, 6).map((v) => (
                <div className="video-card" key={v._id}>
                  <video
                    src={`http://localhost:5000${v.videoUrl}`}
                    controls
                  />
                  <p>{v.title}</p>
                </div>
              ))}
            </div>

            <h3>Latest Courses</h3>

            <div className="course-grid">
              {courses.slice(0, 4).map((c) => (
                <div
                  className="course-card"
                  key={c._id}
                  onClick={() => setSelectedCourse(c)}
                >
                  {c.videos?.length > 0 && (
                    <video src={c.videos[0].url} />
                  )}

                  <h4>{c.title}</h4>

                  <p>{c.description}</p>
                </div>
              ))}
            </div>
          </>
        )}

        {/* USERS */}
        {active === "Users" && (
          <div className="list">
            {users.map((u) => (
              <div
                className="user-item"
                key={u._id}
                onClick={() => setSelectedUser(u)}
              >
                {u.name}
              </div>
            ))}
          </div>
        )}

        {/* VIDEOS */}
        {active === "Videos" && (
          <>
            <div className="header">

              <h3>Videos</h3>

              <button
                className="add-btn"
                onClick={() => setShowVideoModal(true)}
              >
                <FaPlus />
              </button>

            </div>

            <div className="video-grid">
              {videos.map((v) => (
                <div className="video-card" key={v._id}>

                  <video
                    src={`http://localhost:5000${v.videoUrl}`}
                    controls
                  />

                  <p>{v.title}</p>

                  <FaTrash
                    onClick={() => setDeleteVideoId(v._id)}
                  />
                </div>
              ))}
            </div>
          </>
        )}

        {/* COURSES */}
        {active === "Courses" && (
          <>
            <div className="header">

              <h3>Courses</h3>

              {/* ✅ PLUS BUTTON */}
              <button
                className="add-btn"
                onClick={() => setShowCourseModal(true)}
              >
                <FaPlus />
              </button>

            </div>

            <div className="course-grid">
              {courses.map((c) => (
                <div
                  className="course-card"
                  key={c._id}
                  onClick={() => setSelectedCourse(c)}
                >

                  {c.videos?.length > 0 && (
                    <video src={c.videos[0].url} />
                  )}

                  <h4>{c.title}</h4>

                  <p>{c.description}</p>

                  <span>{c.videos?.length} videos</span>

                  <FaTrash
                    onClick={(e) => {
                      e.stopPropagation();
                      setDeleteCourseId(c._id);
                    }}
                  />

                </div>
              ))}
            </div>
          </>
        )}

      </div>

      {/* USER DELETE */}
      {selectedUser && (
        <div className="overlay">
          <div className="modal confirm">

            <h3>Delete {selectedUser.name}?</h3>

            <div className="actions">
              <button onClick={() => deleteUser(selectedUser._id)}>
                Yes
              </button>

              <button onClick={() => setSelectedUser(null)}>
                No
              </button>
            </div>

          </div>
        </div>
      )}

      {/* COURSE VIDEO MODAL */}
      {selectedCourse && (
        <div className="overlay">
          <div className="modal large">

            <h3>{selectedCourse.title}</h3>

            <div className="video-grid">
              {selectedCourse.videos.map((v, i) => (
                <div key={i} className="video-card">

                  <video src={v.url} controls />

                  <p>{v.title}</p>

                </div>
              ))}
            </div>

            <button onClick={() => setSelectedCourse(null)}>
              Close
            </button>

          </div>
        </div>
      )}

      {/* DELETE VIDEO */}
      {deleteVideoId && (
        <div className="overlay">
          <div className="modal confirm">

            <h3>Delete Video?</h3>

            <div className="actions">
              <button onClick={confirmDeleteVideo}>
                Yes
              </button>

              <button onClick={() => setDeleteVideoId(null)}>
                No
              </button>
            </div>

          </div>
        </div>
      )}

      {/* DELETE COURSE */}
      {deleteCourseId && (
        <div className="overlay">
          <div className="modal confirm">

            <h3>Delete Course?</h3>

            <div className="actions">
              <button onClick={confirmDeleteCourse}>
                Yes
              </button>

              <button onClick={() => setDeleteCourseId(null)}>
                No
              </button>
            </div>

          </div>
        </div>
      )}

      {/* VIDEO MODAL */}
      {showVideoModal && (
        <div className="overlay">
          <div className="modal">

            <h3>Upload Video</h3>

            <input
              placeholder="Title"
              onChange={(e) =>
                setVideoData({
                  ...videoData,
                  title: e.target.value
                })
              }
            />

            <input
              type="file"
              onChange={(e) =>
                setVideoData({
                  ...videoData,
                  file: e.target.files[0]
                })
              }
            />

            <button onClick={uploadVideo}>
              Upload
            </button>

          </div>
        </div>
      )}

      {/* COURSE MODAL */}
      {showCourseModal && (
        <div className="overlay">
          <div className="modal">

            <h3>
              <FaPlus /> Create Course
            </h3>

            <input
              placeholder="Title"
              onChange={(e) =>
                setCourseData({
                  ...courseData,
                  title: e.target.value
                })
              }
            />

            <textarea
              placeholder="Description"
              onChange={(e) =>
                setCourseData({
                  ...courseData,
                  description: e.target.value
                })
              }
            />

            {/* ✅ MULTIPLE VIDEO SELECT */}
            <input
              type="file"
              multiple
              accept="video/*"
              onChange={(e) => {

                const files = Array.from(e.target.files);

                console.log("Selected Files:", files);

                setCourseData({
                  ...courseData,
                  files: files
                });
              }}
            />

            {/* ✅ SHOW SELECTED VIDEOS */}
            {courseData.files.length > 0 && (
              <div style={{ marginTop: "10px" }}>

                <p>
                  {courseData.files.length} videos selected
                </p>

                {courseData.files.map((file, index) => (
                  <p key={index}>
                    📹 {file.name}
                  </p>
                ))}

              </div>
            )}

            <button onClick={uploadCourse}>
              <FaPlus /> Create
            </button>

          </div>
        </div>
      )}

    </div>
  );
}

export default AdminDashboard;