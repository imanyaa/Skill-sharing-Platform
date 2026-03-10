import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./components/home";
import Signup from "./components/signup";
import Dashboard from "./components/Dashboard";
import FirstTimeSetup from "./components/FirstTimeSetup";
import AdminDashboard from "./components/AdminDashboard";
import Profile from "./components/Profile"; // profile page component
import ContentLibrary from "./components/ContentLibrary"; // content library component
import LiveSessions from "./components/livesessions"; // live sessions component
import Groups from "./components/Groups"; // groups component
import Cetificates from "./components/cetificates"; // certificates component

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/dashboard" element={<Dashboard />}
        >
        {/* nested child pages under dashboard */}
        <Route path="profile" element={<Profile />} />
        <Route path="library" element={<ContentLibrary />} />
        <Route path="live" element={<LiveSessions />} />
        <Route path="groups" element={<Groups />} />
        <Route path="certificates" element={<Cetificates />} />
      </Route>
      <Route path="/setup" element={<FirstTimeSetup />} />
      
      {/* admin route */}
      <Route path="/admin" element={<AdminDashboard />} />
    </Routes>
  );
}

export default App;