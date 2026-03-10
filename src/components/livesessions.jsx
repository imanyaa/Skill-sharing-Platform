import React, { useState } from "react";
import "./livesessions.css";
import { FaPlus, FaVideo, FaCalendarAlt, FaLink } from "react-icons/fa";

export default function LiveSessions() {
  const [showPopup, setShowPopup] = useState(false);
  const [sessions, setSessions] = useState([
    {
      id: 1,
      title: "React Fundamentals",
      zoomLink: "https://zoom.us/j/123456789",
      description: "Learn the basics of React",
      date: "2024-03-15",
      time: "10:00 AM",
      status: "upcoming"
    },
    {
      id: 2,
      title: "Advanced JavaScript",
      zoomLink: "https://zoom.us/j/987654321",
      description: "Deep dive into JS concepts",
      date: "2024-03-10",
      time: "2:00 PM",
      status: "past"
    }
  ]);

  const [newSession, setNewSession] = useState({
    title: "",
    zoomLink: "",
    description: "",
    date: "",
    time: ""
  });

  const handleAddSession = () => {
    if (newSession.title && newSession.zoomLink) {
      const session = {
        id: Date.now(),
        ...newSession,
        status: "upcoming"
      };
      setSessions([session, ...sessions]);
      setNewSession({
        title: "",
        zoomLink: "",
        description: "",
        date: "",
        time: ""
      });
      setShowPopup(false);
    }
  };

  const upcomingSessions = sessions.filter(s => s.status === "upcoming");
  const pastSessions = sessions.filter(s => s.status === "past");

  return (
    <div className="live-sessions">
      <div className="header">
        <h2><FaVideo /> Live Sessions</h2>
        <button className="add-btn" onClick={() => setShowPopup(true)}>
          <FaPlus /> Add New
        </button>
      </div>

      <div className="sessions-container">
        {/* Upcoming Sessions */}
        <div className="section">
          <h3>Upcoming Sessions</h3>
          <div className="sessions-list">
            {upcomingSessions.length === 0 ? (
              <p className="no-sessions">No upcoming sessions</p>
            ) : (
              upcomingSessions.map(session => (
                <div key={session.id} className="session-card">
                  <div className="session-info">
                    <h4>{session.title}</h4>
                    <p>{session.description}</p>
                    <div className="session-details">
                      <span><FaCalendarAlt /> {session.date} at {session.time}</span>
                    </div>
                  </div>
                  <div className="session-actions">
                    <a href={session.zoomLink} target="_blank" rel="noopener noreferrer" className="join-btn">
                      <FaLink /> Join Zoom
                    </a>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Past Sessions */}
        <div className="section">
          <h3>Past Sessions</h3>
          <div className="sessions-list">
            {pastSessions.length === 0 ? (
              <p className="no-sessions">No past sessions</p>
            ) : (
              pastSessions.map(session => (
                <div key={session.id} className="session-card past">
                  <div className="session-info">
                    <h4>{session.title}</h4>
                    <p>{session.description}</p>
                    <div className="session-details">
                      <span><FaCalendarAlt /> {session.date} at {session.time}</span>
                    </div>
                  </div>
                  <div className="session-actions">
                    <button className="view-recording-btn">View Recording</button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Add Session Popup */}
      {showPopup && (
        <div className="popup">
          <div className="popup-content">
            <h2>Add New Live Session</h2>
            <form onSubmit={(e) => { e.preventDefault(); handleAddSession(); }}>
              <input
                type="text"
                placeholder="Session Title"
                value={newSession.title}
                onChange={(e) => setNewSession({...newSession, title: e.target.value})}
                required
              />
              <input
                type="url"
                placeholder="Zoom Link"
                value={newSession.zoomLink}
                onChange={(e) => setNewSession({...newSession, zoomLink: e.target.value})}
                required
              />
              <textarea
                placeholder="Description/Details"
                value={newSession.description}
                onChange={(e) => setNewSession({...newSession, description: e.target.value})}
                rows="3"
              />
              <input
                type="date"
                value={newSession.date}
                onChange={(e) => setNewSession({...newSession, date: e.target.value})}
                required
              />
              <input
                type="time"
                value={newSession.time}
                onChange={(e) => setNewSession({...newSession, time: e.target.value})}
                required
              />
              <div className="popup-buttons">
                <button type="button" onClick={() => setShowPopup(false)}>Cancel</button>
                <button type="submit">Add Session</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
