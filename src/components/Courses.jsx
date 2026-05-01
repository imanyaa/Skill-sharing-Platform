import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import "./Courses.css";

import {
  FaPlay,
  FaBook,
  FaClock,
  FaCheckCircle,
  FaStar,
  FaRegStar,
  FaPaperPlane
} from "react-icons/fa";

export default function Courses() {

  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedCourse, setSelectedCourse] =
    useState(null);

  const [currentVideoIndex, setCurrentVideoIndex] =
    useState(0);

  const [completedVideos, setCompletedVideos] =
    useState([]);

  const [rating, setRating] = useState(4);

  /* NEW FEEDBACK STATES */

  const [feedback, setFeedback] = useState("");

  const [feedbacks, setFeedbacks] = useState([]);

  const videoRef = useRef(null);

  useEffect(() => {

    fetchCourses();

  }, []);

  const fetchCourses = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/api/courses"
      );

      setCourses(res.data);

    } catch (err) {

      console.log(err);

    } finally {

      setLoading(false);

    }

  };

  /* OPEN COURSE */

  const openCourse = (course) => {

    setSelectedCourse(course);

    setCurrentVideoIndex(0);

    setCompletedVideos([]);

    setFeedbacks([]);

  };

  /* CURRENT VIDEO */

  const currentVideo =
    selectedCourse?.videos?.[currentVideoIndex];

  /* PROGRESS */

  const progress =
    selectedCourse?.videos?.length > 0
      ? (completedVideos.length /
          selectedCourse.videos.length) *
        100
      : 0;

  /* VIDEO END */

  const handleVideoEnd = () => {

    const currentId = currentVideoIndex;

    if (!completedVideos.includes(currentId)) {

      setCompletedVideos((prev) => [
        ...prev,
        currentId
      ]);

    }

    /* AUTO NEXT */

    if (
      currentVideoIndex <
      selectedCourse.videos.length - 1
    ) {

      setCurrentVideoIndex(
        currentVideoIndex + 1
      );

    }

  };

  /* MANUAL COMPLETE */

  const markAsComplete = () => {

    if (
      !completedVideos.includes(
        currentVideoIndex
      )
    ) {

      setCompletedVideos((prev) => [
        ...prev,
        currentVideoIndex
      ]);

    }

  };

  /* SUBMIT FEEDBACK */

  const submitFeedback = () => {

    if (!feedback.trim()) return;

    const newFeedback = {
      text: feedback,
      rating: rating,
      date: new Date().toLocaleDateString()
    };

    setFeedbacks((prev) => [
      newFeedback,
      ...prev
    ]);

    setFeedback("");

  };

  if (loading) {

    return (

      <div className="courses-loading">
        Loading Courses...
      </div>

    );

  }

  return (

    <div className="courses-page">

      {/* COURSE LIST */}

      {!selectedCourse ? (

        <div className="courses-grid">

          {courses.map((course) => {

            const firstVideo =
              course.videos &&
              course.videos.length > 0
                ? (
                    course.videos[0].videoUrl ||
                    course.videos[0].url
                  )
                : null;

            return (

              <div
                className="course-card"
                key={course._id}
                onClick={() => openCourse(course)}
              >

                {/* THUMBNAIL */}

                <div className="course-thumbnail">

                  {firstVideo ? (

                    <video
                      src={firstVideo}
                      muted
                    />

                  ) : (

                    <img
                      src={
                        course.thumbnail ||
                        "https://via.placeholder.com/400"
                      }
                      alt=""
                    />

                  )}

                  <div className="play-overlay">

                    <FaPlay />

                  </div>

                </div>

                {/* CONTENT */}

                <div className="course-content">

                  <h2>
                    {course.title}
                  </h2>

                  <p>
                    {course.description}
                  </p>

                  <div className="course-footer">

                    <span>
                      <FaBook />
                      {
                        course.videos?.length
                      } Videos
                    </span>

                    <span>
                      <FaClock />
                      Self Learning
                    </span>

                  </div>

                </div>

              </div>

            );

          })}

        </div>

      ) : (

        /* =====================
           COURSE PLAYER
        ===================== */

        <div className="course-player-page">

          {/* LEFT */}

          <div className="player-left">

            {/* VIDEO */}

            <div className="video-wrapper">

              <video
                ref={videoRef}
                src={
                  currentVideo?.videoUrl ||
                  currentVideo?.url
                }
                controls
                autoPlay
                className="main-course-video"
                onEnded={handleVideoEnd}
              />

            </div>

            {/* VIDEO INFO */}

            <div className="video-details-card">

              <div className="video-meta">

                <span>

                  <FaClock />

                  {
                    currentVideo?.duration ||
                    "10:20"
                  }

                </span>

                <span>

                  <FaBook />

                  Design

                </span>

              </div>

              <button
                className="complete-btn"
                onClick={markAsComplete}
              >

                <FaCheckCircle />

                Mark as Complete

              </button>

            </div>

            {/* ================= FEEDBACK SECTION ================= */}

            <div className="feedback-section">

              <h3>
                Course Feedback
              </h3>

              {/* STARS */}

              <div className="stars feedback-stars">

                {[1, 2, 3, 4, 5].map(
                  (star) => (

                    <span
                      key={star}
                      onClick={() =>
                        setRating(star)
                      }
                    >

                      {rating >= star ? (

                        <FaStar />

                      ) : (

                        <FaRegStar />

                      )}

                    </span>

                  )
                )}

              </div>

              {/* TEXTAREA */}

              <textarea
                placeholder="Write your feedback..."
                value={feedback}
                onChange={(e) =>
                  setFeedback(e.target.value)
                }
              />

              {/* BUTTON */}

              <button
                className="feedback-btn"
                onClick={submitFeedback}
              >

                <FaPaperPlane />

                Submit Feedback

              </button>

              {/* FEEDBACK LIST */}

              <div className="feedback-list">

                {feedbacks.length === 0 ? (

                  <p className="no-feedback">
                    No feedback yet
                  </p>

                ) : (

                  feedbacks.map((item, index) => (

                    <div
                      className="feedback-card"
                      key={index}
                    >

                      <div className="feedback-top">

                        <div className="feedback-rating">

                          {[1,2,3,4,5].map((s) => (

                            item.rating >= s ? (
                              <FaStar key={s} />
                            ) : (
                              <FaRegStar key={s} />
                            )

                          ))}

                        </div>

                        <span>
                          {item.date}
                        </span>

                      </div>

                      <p>
                        {item.text}
                      </p>

                    </div>

                  ))

                )}

              </div>

            </div>

          </div>

          {/* RIGHT */}

          <div className="player-right">

            {/* TOP */}

            <div className="sidebar-top">

              <h3>
                Course Videos
              </h3>

              <span className="complete-text">

                {Math.round(progress)}%
                Complete

              </span>

            </div>

            {/* PROGRESS */}

            <div className="progress-bar">

              <div
                className="progress-fill"
                style={{
                  width: `${progress}%`
                }}
              />

            </div>

            {/* VIDEO LIST */}

            <div className="video-list">

              {selectedCourse.videos.map(
                (video, index) => (

                  <div
                    key={index}
                    className={`video-item ${
                      currentVideoIndex ===
                      index
                        ? "active-video"
                        : ""
                    }`}
                    onClick={() =>
                      setCurrentVideoIndex(
                        index
                      )
                    }
                  >

                    <div className="video-left">

                      <div className="small-thumb">

                        <FaPlay />

                      </div>

                      <div>

                        <h4>
                          {video.title}
                        </h4>

                        <p>
                          {video.duration ||
                            "8:24"}
                        </p>

                      </div>

                    </div>

                    {completedVideos.includes(
                      index
                    ) && (

                      <FaCheckCircle className="completed-icon" />

                    )}

                  </div>

                )
              )}

            </div>

          </div>

        </div>

      )}

    </div>

  );

}