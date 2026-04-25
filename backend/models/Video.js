import mongoose from "mongoose";

const videoSchema = new mongoose.Schema({
  title: {
    type: String,
    default: "Untitled"
  },
  description: {
    type: String,
    default: ""
  },
  videoUrl: {
    type: String,
    required: true
  },
  contentType: {
    type: String,
    enum: ["video", "pdf"],
    default: "video"
  },

  /* =========================
     🔥 NEW: USER PROGRESS DATA
  ========================= */

  // store watch progress per user
  progress: [
    {
      userId: {
        type: String,
        required: true
      },
      watchedSeconds: {
        type: Number,
        default: 0
      },
      completed: {
        type: Boolean,
        default: false
      },
      updatedAt: {
        type: Date,
        default: Date.now
      }
    }
  ],

  // optional: total duration (can be set later)
  duration: {
    type: Number,
    default: 0
  },

  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Video = mongoose.model("Video", videoSchema);

export default Video; // ✅ VERY IMPORTANT