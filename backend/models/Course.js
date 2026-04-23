import mongoose from "mongoose";

const videoSchema = new mongoose.Schema({
  title: String,
  url: String
});

const courseSchema = new mongoose.Schema({
  title: String,
  description: String,
  videos: [videoSchema]
}, { timestamps: true });

export default mongoose.model("Course", courseSchema);