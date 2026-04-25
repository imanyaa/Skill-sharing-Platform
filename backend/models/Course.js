import mongoose from "mongoose";

/* =========================
   EXISTING VIDEO SCHEMA (UNCHANGED)
========================= */
const videoSchema = new mongoose.Schema({
  title: String,
  url: String
});

/* =========================
   COURSE SCHEMA
========================= */
const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },

  description: {
    type: String,
    default: ""
  },

  // ✅ KEEP YOUR EXISTING STRUCTURE
  videos: [videoSchema],

  /* =========================
     🔥 THUMBNAIL (IMPROVED)
  ========================= */
  thumbnail: {
    type: String,
    default: "https://via.placeholder.com/300x180?text=Course+Thumbnail"
  },

  /* =========================
     🔥 USER PROGRESS
  ========================= */
  progress: [
    {
      userId: {
        type: String,
        required: true
      },

      completedVideos: {
        type: Number,
        default: 0
      },

      totalVideos: {
        type: Number,
        default: 0
      },

      percentage: {
        type: Number,
        default: 0
      },

      lastUpdated: {
        type: Date,
        default: Date.now
      }
    }
  ]

}, { timestamps: true });

export default mongoose.model("Course", courseSchema);