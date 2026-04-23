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
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Video = mongoose.model("Video", videoSchema);

export default Video; // ✅ VERY IMPORTANT