import React, { useEffect, useRef, useState } from "react";
import "./MyLearning.css";

import {
  FaFire,
  FaTrophy,
  FaCheckCircle,
  FaPlay,
  FaBookOpen,
  FaChartLine,
} from "react-icons/fa";

export default function MyLearning() {
  const [videos, setVideos] = useState([]);

  const [streak, setStreak] = useState(0);
  const [level, setLevel] = useState(1);
  const [completed, setCompleted] = useState(0);
  const [totalProgress, setTotalProgress] = useState(0);

  const [selectedVideo, setSelectedVideo] =
    useState(null);

  const [progressMap, setProgressMap] =
    useState({});

  const playerRef = useRef(null);

  /* ================= LOAD ================= */

  useEffect(() => {
    fetchVideos();
    loadProgress();
  }, []);

  /* ================= FETCH VIDEOS ================= */

  const fetchVideos = async () => {
    try {
      const res = await fetch(
        "http://localhost:5000/api/videos"
      );

      const data = await res.json();

      setVideos(data);

      const savedProgress =
        JSON.parse(
          localStorage.getItem("videoProgress")
        ) || {};

      calculateStats(data, savedProgress);
    } catch (err) {
      console.log(err);
    }
  };

  /* ================= LOAD PROGRESS ================= */

  const loadProgress = () => {
    const saved =
      JSON.parse(
        localStorage.getItem("videoProgress")
      ) || {};

    setProgressMap(saved);
  };

  /* ================= OPEN VIDEO ================= */

  const openVideo = (video) => {
    setSelectedVideo(video);
  };

  /* ================= SAVE PROGRESS ================= */

  const saveProgress = () => {
    if (
      !playerRef.current ||
      !selectedVideo
    )
      return;

    const current =
      playerRef.current.currentTime;

    const duration =
      playerRef.current.duration || 1;

    const percent = Math.floor(
      (current / duration) * 100
    );

    const updated = {
      ...progressMap,

      [selectedVideo._id]: {
        watchedSeconds: current,
        duration,
        percent,
        completed: percent >= 95,
      },
    };

    setProgressMap(updated);

    localStorage.setItem(
      "videoProgress",
      JSON.stringify(updated)
    );

    calculateStats(videos, updated);
  };

  /* ================= STATS ================= */

  const calculateStats = (
    videoList,
    progressData
  ) => {
    let completedCount = 0;

    let totalPercent = 0;

    videoList.forEach((video) => {
      const progress =
        progressData[video._id];

      if (progress) {
        totalPercent += progress.percent || 0;

        if (progress.completed) {
          completedCount++;
        }
      }
    });

    const avg =
      videoList.length > 0
        ? Math.floor(
            totalPercent / videoList.length
          )
        : 0;

    setCompleted(completedCount);

    setTotalProgress(avg);

    setStreak(completedCount + 5);

    setLevel(
      Math.floor(completedCount / 2) + 1
    );
  };

  /* ================= CONTINUE LEARNING ================= */

  const continueWatching = videos.filter(
    (video) => {
      const progress =
        progressMap[video._id];

      return (
        progress &&
        progress.percent > 0 &&
        progress.percent < 95
      );
    }
  );

  /* ================= COMPLETED ================= */

  const completedVideos = videos.filter(
    (video) => {
      const progress =
        progressMap[video._id];

      return progress?.completed;
    }
  );

  /* ================= NEW COURSES ================= */

  const newCourses = videos.filter((video) => {
    return !progressMap[video._id];
  });

  return (
    <div className="learning-container">
      {/* ================= HEADER ================= */}

      <div className="top-header">
        <div>
          <h1>My Learning</h1>

          <p>
            Track your progress and continue
            learning 🚀
          </p>
        </div>
      </div>

      {/* ================= STATS ================= */}

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon orange">
            <FaFire />
          </div>

          <div>
            <h2>{streak}</h2>
            <span>Day Streak</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon blue">
            <FaTrophy />
          </div>

          <div>
            <h2>Level {level}</h2>
            <span>Your Level</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon green">
            <FaCheckCircle />
          </div>

          <div>
            <h2>{completed}</h2>
            <span>Completed</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon purple">
            <FaChartLine />
          </div>

          <div>
            <h2>{totalProgress}%</h2>
            <span>Total Progress</span>
          </div>
        </div>
      </div>

      {/* ================= CONTINUE LEARNING ================= */}

      <div className="section">
        <div className="section-title">
          <h2>
            <FaPlay />
            Continue Learning
          </h2>
        </div>

        {continueWatching.length === 0 ? (
          <div className="empty-box">
            No active courses
          </div>
        ) : (
          <div className="course-grid">
            {continueWatching.map((video) => (
              <div
                key={video._id}
                className="course-card"
              >
                <div className="thumb-wrapper">
                  <video
                    muted
                    preload="metadata"
                    poster={
                      video.thumbnail
                        ? video.thumbnail.startsWith(
                            "http"
                          )
                          ? video.thumbnail
                          : `http://localhost:5000${video.thumbnail}`
                        : ""
                    }
                    src={
                      video.videoUrl.startsWith(
                        "http"
                      )
                        ? video.videoUrl
                        : `http://localhost:5000${video.videoUrl}`
                    }
                  />

                  <div
                    className="play-overlay"
                    onClick={() =>
                      openVideo(video)
                    }
                  >
                    <FaPlay />
                  </div>
                </div>

                <div className="course-content">
                  <h3>{video.title}</h3>

                  <div className="progress-row">
                    <span>Progress</span>

                    <span>
                      {progressMap[
                        video._id
                      ]?.percent || 0}
                      %
                    </span>
                  </div>

                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{
                        width: `${
                          progressMap[
                            video._id
                          ]?.percent || 0
                        }%`,
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ================= COMPLETED COURSES ================= */}

      <div className="section">
        <div className="section-title">
          <h2>
            <FaBookOpen />
            Completed Courses
          </h2>
        </div>

        {completedVideos.length === 0 ? (
          <div className="empty-box">
            No completed courses
          </div>
        ) : (
          <div className="course-grid">
            {completedVideos.map((video) => (
              <div
                key={video._id}
                className="course-card completed-card"
              >
                <div className="thumb-wrapper">
                  <video
                    muted
                    preload="metadata"
                    poster={
                      video.thumbnail
                        ? video.thumbnail.startsWith(
                            "http"
                          )
                          ? video.thumbnail
                          : `http://localhost:5000${video.thumbnail}`
                        : ""
                    }
                    src={
                      video.videoUrl.startsWith(
                        "http"
                      )
                        ? video.videoUrl
                        : `http://localhost:5000${video.videoUrl}`
                    }
                  />

                  <div
                    className="play-overlay"
                    onClick={() =>
                      openVideo(video)
                    }
                  >
                    <FaPlay />
                  </div>
                </div>

                <div className="course-content">
                  <h3>{video.title}</h3>

                  <div className="completed-tag">
                    Completed ✓
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ================= NEW COURSES ================= */}

      <div className="section">
        <div className="section-title">
          <h2>
            <FaBookOpen />
            New Courses
          </h2>
        </div>

        {newCourses.length === 0 ? (
          <div className="empty-box">
            No new courses
          </div>
        ) : (
          <div className="course-grid">
            {newCourses.map((video) => (
              <div
                key={video._id}
                className="course-card"
              >
                <div className="thumb-wrapper">
                  <video
                    muted
                    preload="metadata"
                    poster={
                      video.thumbnail
                        ? video.thumbnail.startsWith(
                            "http"
                          )
                          ? video.thumbnail
                          : `http://localhost:5000${video.thumbnail}`
                        : ""
                    }
                    src={
                      video.videoUrl.startsWith(
                        "http"
                      )
                        ? video.videoUrl
                        : `http://localhost:5000${video.videoUrl}`
                    }
                  />

                  <div
                    className="play-overlay"
                    onClick={() =>
                      openVideo(video)
                    }
                  >
                    <FaPlay />
                  </div>
                </div>

                <div className="course-content">
                  <h3>{video.title}</h3>

                  <button
                    className="start-btn"
                    onClick={() =>
                      openVideo(video)
                    }
                  >
                    Start Learning
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ================= VIDEO PLAYER ================= */}

      {selectedVideo && (
        <div className="video-modal">
          <div className="video-popup">
            <button
              className="close-btn"
              onClick={() =>
                setSelectedVideo(null)
              }
            >
              ✕
            </button>

            <video
              ref={playerRef}
              controls
              autoPlay
              onTimeUpdate={saveProgress}
              src={
                selectedVideo.videoUrl.startsWith(
                  "http"
                )
                  ? selectedVideo.videoUrl
                  : `http://localhost:5000${selectedVideo.videoUrl}`
              }
            />

            <div className="popup-content">
              <h3>{selectedVideo.title}</h3>

              <div className="popup-progress">
                Progress:{" "}
                {progressMap[
                  selectedVideo._id
                ]?.percent || 0}
                %
              </div>

              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{
                    width: `${
                      progressMap[
                        selectedVideo._id
                      ]?.percent || 0
                    }%`,
                  }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}