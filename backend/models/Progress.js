import mongoose from "mongoose";

const progressSchema = new mongoose.Schema({
  userId: { type: String, required: true }, // Firebase UID or email
  videoId: { type: mongoose.Schema.Types.ObjectId, ref: "Video" },
  watchedSeconds: { type: Number, default: 0 },
  completed: { type: Boolean, default: false },
  lastWatched: { type: Date, default: Date.now }
});

export default mongoose.model("Progress", progressSchema);