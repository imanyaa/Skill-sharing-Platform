import React, { useState } from "react";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [activeSection, setActiveSection] = useState("Dashboard");

  const renderContent = () => {
    switch (activeSection) {
      case "Users":
        return (
          <div className="section-box">
            <h3>User Management</h3>
            <p>Manage users, roles and account status.</p>
          </div>
        );

      case "Videos":
        return (
          <div className="section-box">
            <h3>Video Management</h3>
            <p>Manage uploaded videos and content approvals.</p>
          </div>
        );

      case "Reviews":
        return (
          <div className="section-box">
            <h3>Review Management</h3>
            <p>Approve, delete and monitor user reviews.</p>
          </div>
        );

      case "Skills":
        return (
          <div className="section-box">
            <h3>Skills Management</h3>
            <p>Approve, edit and manage platform skills.</p>
          </div>
        );

      default:
        return (
          <div className="sections">
            <div
              className="section-box clickable"
              onClick={() => setActiveSection("Users")}
            >
              <h3>User Management</h3>
              <p>Manage users, roles and account status.</p>
            </div>

            <div
              className="section-box clickable"
              onClick={() => setActiveSection("Videos")}
            >
              <h3>Video Management</h3>
              <p>Manage uploaded videos and content approvals.</p>
            </div>

            <div
              className="section-box clickable"
              onClick={() => setActiveSection("Reviews")}
            >
              <h3>Review Management</h3>
              <p>Approve, delete and monitor user reviews.</p>
            </div>

            <div
              className="section-box clickable"
              onClick={() => setActiveSection("Skills")}
            >
              <h3>Skills Management</h3>
              <p>Approve, edit and manage platform skills.</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="admin-container">
      
      {/* Top Bar (Search Removed) */}
      <div className="top-bar">
        <div className="admin-profile">A</div>
      </div>

      {/* Welcome Card */}
      <div className="welcome-card">
        <h1>Welcome back, Admin 👋</h1>
        <p>Here’s an overview of the platform.</p>
      </div>

      {/* Stats Cards */}
      <div className="stats">
        <div
          className="stat-card"
          onClick={() => setActiveSection("Users")}
          style={{ cursor: "pointer" }}
        >
          <h2>12,540</h2>
          <p>Total Users</p>
        </div>

        <div
          className="stat-card"
          onClick={() => setActiveSection("Videos")}
          style={{ cursor: "pointer" }}
        >
          <h2>875</h2>
          <p>Total Videos</p>
        </div>

        <div
          className="stat-card"
          onClick={() => setActiveSection("Reviews")}
          style={{ cursor: "pointer" }}
        >
          <h2>1,432</h2>
          <p>Reviews</p>
        </div>

        <div
          className="stat-card"
          onClick={() => setActiveSection("Skills")}
          style={{ cursor: "pointer" }}
        >
          <h2>320</h2>
          <p>Total Skills</p>
        </div>
      </div>

      {/* Dynamic Content */}
      {renderContent()}
    </div>
  );
}

export default AdminDashboard;