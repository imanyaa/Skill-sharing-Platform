import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url"; // ✅ REQUIRED

import profileRoutes from "./routes/profileRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import videoRoutes from "./routes/videoRoutes.js";
import groupRoutes from "./routes/groupRoutes.js";
import premiumRoutes from "./routes/premiumRoutes.js";
import liveSessionRoutes from "./routes/liveSessionRoutes.js";
import courseRoutes from "./routes/courseRoutes.js";

// ✅ NEW (Progress tracking)
import progressRoutes from "./routes/progressRoutes.js";

import User from "./models/profile.js";

dotenv.config();

const app = express();

/* =========================
   FIX __dirname (ES MODULE)
========================= */
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/* =========================
   Middlewares
========================= */

// ✅ Allow frontend
app.use(cors());

// ✅ Parse JSON
app.use(express.json());

// ✅ SERVE UPLOADS
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

/* =========================
   API Routes
========================= */

app.use("/api/profile", profileRoutes);
app.use("/api/users", userRoutes);
app.use("/api/videos", videoRoutes);
app.use("/api/groups", groupRoutes);
app.use("/api/premium", premiumRoutes);
app.use("/api/live-sessions", liveSessionRoutes);
app.use("/api/courses", courseRoutes);

// ✅ NEW PROGRESS ROUTE (🔥 IMPORTANT)
app.use("/api/progress", progressRoutes);

/* =========================
   Test Route
========================= */
app.get("/", (req, res) => {
  res.send("API is running...");
});

/* =========================
   DEBUG VIDEO TEST
========================= */
app.get("/test-video", (req, res) => {
  res.sendFile(path.join(__dirname, "uploads", "test.mp4"));
});

/* =========================
   Admin Users Count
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