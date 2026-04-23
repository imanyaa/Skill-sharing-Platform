import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import path from "path"; // ✅ REQUIRED

import profileRoutes from "./routes/profileRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import videoRoutes from "./routes/videoRoutes.js";
import groupRoutes from "./routes/groupRoutes.js";
import premiumRoutes from "./routes/premiumRoutes.js"; // ✅ Premium
import liveSessionRoutes from "./routes/liveSessionRoutes.js"; // ✅ Live Sessions
import courseRoutes from "./routes/courseRoutes.js"; // ✅ NEW (Courses)

import User from "./models/profile.js";

dotenv.config();

const app = express();

/* =========================
   Middlewares
========================= */

// ✅ Allow frontend (important for fetch)
app.use(cors());

// ✅ Parse JSON body (VERY IMPORTANT for saving data)
app.use(express.json());

// ✅ Serve uploaded files
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

/* =========================
   API Routes
========================= */

app.use("/api/profile", profileRoutes);
app.use("/api/users", userRoutes);
app.use("/api/videos", videoRoutes);
app.use("/api/groups", groupRoutes);

// ✅ PREMIUM ROUTE
app.use("/api/premium", premiumRoutes);

// ✅ LIVE SESSIONS ROUTE
app.use("/api/live-sessions", liveSessionRoutes);

// ✅ COURSES ROUTE (NEW 🔥)
app.use("/api/courses", courseRoutes);

/* =========================
   Test Route
========================= */

app.get("/", (req, res) => {
  res.send("API is running...");
});

/* =========================
   Admin Users Count Route
========================= */

app.get("/api/admin/users-count", async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    res.json({ totalUsers });
  } catch (error) {
    console.error("❌ Error fetching user count:", error);
    res.status(500).json({
      message: "Error fetching user count"
    });
  }
});

/* =========================
   MongoDB Connection
========================= */

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB Connected");
    console.log("👉 DB Name:", mongoose.connection.name);
    console.log("👉 Host:", mongoose.connection.host);
  })
  .catch((err) => {
    console.log("❌ MongoDB Error:", err);
  });

/* =========================
   Server Start
========================= */

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
