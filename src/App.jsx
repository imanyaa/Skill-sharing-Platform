import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./components/home";
import Signup from "./components/signup";
import Dashboard from "./components/dashboard";
import FirstTimeSetup from "./components/FirstTimeSetup";
import AdminDashboard from "./components/AdminDashboard";
import Profile from "./components/Profile";
import ContentLibrary from "./components/ContentLibrary";
import LiveSessions from "./components/livesessions";
import Groups from "./components/Groups";
import Courses from "./components/Courses"; // ✅ FIXED
import MyLearning from "./components/MyLearning";
import PremiumPage from "./components/Premium";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/signup" element={<Signup />} />

      <Route path="/dashboard" element={<Dashboard />}>
        {/* nested child pages under dashboard */}
        <Route path="profile" element={<Profile />} />
        <Route path="my-learning" element={<MyLearning />} />
        <Route path="library" element={<ContentLibrary />} />
        <Route path="live" element={<LiveSessions />} />
        <Route path="groups" element={<Groups />} />

        {/* ✅ FIXED ROUTE */}
        <Route path="certificates" element={<Courses />} />

        <Route path="premium" element={<PremiumPage />} />
      </Route>

      <Route path="/setup" element={<FirstTimeSetup />} />

      {/* admin route */}
      <Route path="/admin" element={<AdminDashboard />} />
    </Routes>
  );
}

export default App;