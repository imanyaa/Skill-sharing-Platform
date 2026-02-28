import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./components/home";
import Signup from "./components/signup";
import Dashboard from "./components/Dashboard";
import FirstTimeSetup from "./components/FirstTimeSetup";
import AdminDashboard from "./components/AdminDashboard"; // ✅ ADD THIS

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/setup" element={<FirstTimeSetup />} />
      
      {/* ✅ ADD THIS ROUTE */}
      <Route path="/admin" element={<AdminDashboard />} />
    </Routes>
  );
}

export default App;