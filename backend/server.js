import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

import profileRoutes from "./routes/profileRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import User from "./models/profile.js"; // 👈 User Model Import

dotenv.config();

const app = express();

// =========================
// Middlewares
// =========================
app.use(cors());
app.use(express.json());

// =========================
// Routes
// =========================
app.use("/api/profile", profileRoutes);
app.use("/api/users", userRoutes);

// =========================
// ✅ NEW ADMIN USERS COUNT ROUTE
// =========================
app.get("/api/admin/users-count", async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    res.json({ totalUsers });
  } catch (error) {
    console.error("❌ Error fetching user count:", error);
    res.status(500).json({ message: "Error fetching user count" });
  }
});

// =========================
// MongoDB Connection with Debug Logs
// =========================
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB Connected");
    console.log("👉 Connected DB Name:", mongoose.connection.name);
    console.log("👉 Connected Host:", mongoose.connection.host);
  })
  .catch((err) => console.log("❌ MongoDB Error:", err));

// =========================
// Server Start
// =========================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});