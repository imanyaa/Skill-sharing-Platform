import React, { useState, useEffect } from "react";
import axios from "axios";
import "./livesessions.css";
import { FaVideo, FaCalendarAlt, FaLink } from "react-icons/fa";

export default function LiveSessions() {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSessions();
  }, []);

  const fetchSessions = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/live-sessions");

      // 🔥 Auto update status based on current date/time
      const now = new Date();

      const updatedSessions = res.data.map(session => {
        const sessionDateTime = new Date(`${session.date}T${session.time}`);

        if (sessionDateTime < now) {
          return { ...session, status: "past" };
        }
        return { ...session, status: "upcoming" };
      });

      setSessions(updatedSessions);
      setLoading(false);
    } catch (err) {
      console.log("❌ Error fetching sessions:", err);
      setLoading(false);
    }
  };

  const upcomingSessions = sessions.filter(
    s => s.status === "upcoming"
  );

  const pastSessions = sessions.filter(
    s => s.status === "past"
  );

  return (
    <div className="live-sessions">
      <div className="header">
        <h2><FaVideo /> Live Sessions</h2>
      </div>

      <div className="sessions-container">

        {/* 🔄 LOADING */}
        {loading ? (
          <p className="no-sessions">Loading sessions...</p>
        ) : (
          <>
            {/* ================= UPCOMING ================= */}
            <div className="section">
              <h3>Upcoming Sessions</h3>

              <div className="sessions-list">
                {upcomingSessions.length === 0 ? (
                  <p className="no-sessions">No upcoming sessions</p>
                ) : (
                  upcomingSessions.map(session => (
                    <div key={session._id} className="session-card">
                      <div className="session-info">
                        <h4>{session.title}</h4>
                        <p>{session.description}</p>

                        <div className="session-details">
                          <span>
                            <FaCalendarAlt /> {session.date} at {session.time}
                          </span>
                        </div>
                      </div>

                      <div className="session-actions">
                        <a
                          href={session.zoomLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="join-btn"
                        >
                          <FaLink /> Join Zoom
                        </a>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* ================= PAST ================= */}
            <div className="section">
              <h3>Past Sessions</h3>

              <div className="sessions-list">
                {pastSessions.length === 0 ? (
                  <p className="no-sessions">No past sessions</p>
                ) : (
                  pastSessions.map(session => (
                    <div key={session._id} className="session-card past">
                      <div className="session-info">
                        <h4>{session.title}</h4>
                        <p>{session.description}</p>

                        <div className="session-details">
                          <span>
                            <FaCalendarAlt /> {session.date} at {session.time}
                          </span>
                        </div>
                      </div>

                      <div className="session-actions">
                        <button className="view-recording-btn">
                          View Recording
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}