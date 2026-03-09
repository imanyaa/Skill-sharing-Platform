import React, { useState, useEffect } from "react";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [activeSection, setActiveSection] = useState("Dashboard");

  // ✅ NEW STATE FOR TOTAL USERS
  const [totalUsers, setTotalUsers] = useState(0);

  // ✅ FETCH USERS COUNT FROM BACKEND
  useEffect(() => {
    fetch("http://localhost:5000/api/admin/users-count")
      .then((res) => res.json())
      .then((data) => setTotalUsers(data.totalUsers))
      .catch((err) => console.log("Error fetching users:", err));
  }, []);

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
      
      {/* Top Bar */}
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
          {/* ✅ DYNAMIC VALUE */}
          <h2>{totalUsers}</h2>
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