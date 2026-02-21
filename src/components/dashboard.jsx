import React from "react";
import "./dashboard.css";
import heroImage from "../assets/learn2.png"; // use your exact image

const Dashboard = () => {
  return (
    <div className="dashboard-wrapper">
      <div className="dashboard-container">
        
        {/* Sidebar */}
        <div className="sidebar">
          <h1 className="logo">CAIO</h1>

          <ul className="menu">
            <li className="active">Dashboard</li>
            <li>Profile</li>
            <li>Library</li>
            <li>Q&A</li>
            <li>Live</li>
            <li>Find Group</li>
            <li>Reviews</li>
          </ul>

          <div className="logout">Log out</div>
        </div>

        {/* Main Content */}
        <div className="main-content">
          <div className="top-bar">
            <h2>Dashboard</h2>
            <div className="notification">🔔</div>
          </div>

          <div className="search-bar">
            <input type="text" placeholder="search...." />
          </div>

          {/* Hero Card */}
          <div className="hero-card">
            <div className="hero-text">
              <h1>Hi! Imanya</h1>
              <p>Sharpen Your Skills with CAIO</p>
            </div>

            <img src={heroImage} alt="hero" className="hero-img" />
          </div>

          {/* Category Buttons */}
          <div className="categories">
            <div className="cat-card">UI/UX</div>
            <div className="cat-card">Frontend</div>
            <div className="cat-card">Fullstack</div>
          </div>

          {/* Groups Card */}
          

        </div>
      </div>
    </div>
  );
};

export default Dashboard;
