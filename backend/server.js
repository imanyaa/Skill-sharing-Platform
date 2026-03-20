import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

import profileRoutes from "./routes/profileRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import videoRoutes from "./routes/videoRoutes.js";

import User from "./models/profile.js";

dotenv.config();

const app = express();

/* =========================
   Middlewares
========================= */

app.use(cors());
app.use(express.json());

// Serve uploaded videos
app.use("/uploads", express.static("uploads"));

/* =========================
   API Routes
========================= */

app.use("/api/profile", profileRoutes);
app.use("/api/users", userRoutes);
app.use("/api/videos", videoRoutes);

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

mongoose.connect(process.env.MONGO_URI)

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