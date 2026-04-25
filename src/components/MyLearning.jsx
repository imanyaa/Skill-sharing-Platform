import React, { useEffect, useState } from "react";
import "./MyLearning.css";

export default function MyLearning() {
  const [videos, setVideos] = useState([]);
  const [history, setHistory] = useState([]);

  const [streak, setStreak] = useState(0);
  const [level, setLevel] = useState(1);
  const [completed, setCompleted] = useState(0);

  const userId = "demoUser"; // 🔥 replace with real auth later

  useEffect(() => {
    fetchVideos();
    loadHistory();
  }, []);

  const fetchVideos = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/videos");
      const data = await res.json();

      setVideos(data);

      // 🔥 REAL LOGIC USING PROGRESS
      let completedCount = 0;

      data.forEach(video => {
        const progress = video.progress?.find(p => p.userId === userId);

        if (progress?.completed) {
          completedCount++;
        }
      });

      setCompleted(completedCount);
      setStreak(completedCount); // simple streak logic
      setLevel(Math.floor(completedCount / 3) + 1);

    } catch (err) {
      console.error(err);
    }
  };

  // ✅ LOAD HISTORY
  const loadHistory = () => {
    const saved = JSON.parse(localStorage.getItem("videoHistory")) || [];
    setHistory(saved);
  };

  return (
    <div className="learning-container">

      <h1>My Learning</h1>
      <p className="subtitle">
        Track your progress and continue learning 🚀
      </p>

      {/* ================= STATS ================= */}
      <div className="stats-grid">

        <div className="stat-card">
          <h2>{streak}</h2>
          <p>🔥 Streak</p>
        </div>

        <div className="stat-card">
          <h2>Level {level}</h2>
          <p>⭐ Your Level</p>
        </div>

        <div className="stat-card">
          <h2>{completed}</h2>
          <p>✅ Completed</p>
        </div>

      </div>

      {/* ================= CONTINUE LEARNING ================= */}
      <div className="section">
        <h2>Continue Learning</h2>

        <div className="course-grid">
          {videos.map((video) => {
            const progress = video.progress?.find(p => p.userId === userId);
            const percent = progress
              ? Math.min(100, Math.floor((progress.watchedSeconds / 300) * 100))
              : 0;

            if (percent === 0 || percent === 100) return null;

            return (
              <div key={video._id} className="course-card">

                {/* ✅ Thumbnail (Cloudinary or fallback) */}
                {video.thumbnail ? (
                  <img src={video.thumbnail} alt="thumb" />
                ) : (
                  <video src={video.videoUrl} muted />
                )}

                <h4>{video.title}</h4>

                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: `${percent}%` }}
                  ></div>
                </div>

                <span>{percent}% completed</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* ================= WATCH HISTORY ================= */}
      <div className="section">
        <h2>Watch History</h2>

        {history.length === 0 ? (
          <p>No history yet</p>
        ) : (
          <div className="history-grid">
            {history.map((item, i) => (
              <div key={i} className="history-card">

                {item.thumbnail ? (
                  <img src={item.thumbnail} alt="thumb" />
                ) : (
                  <video src={item.videoUrl} muted />
                )}

                <p>{item.title}</p>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}