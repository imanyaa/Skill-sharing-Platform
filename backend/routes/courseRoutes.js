import express from "express";
import multer from "multer";
import cloudinary from "../config/cloudinary.js";
import Course from "../models/Course.js";

const router = express.Router();

// ✅ memory storage (for cloudinary)
const storage = multer.memoryStorage();
const upload = multer({ storage });

/* =========================
   CREATE COURSE WITH MULTIPLE VIDEOS
========================= */
router.post("/", upload.array("videos"), async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ error: "No videos uploaded ❌" });
    }

    const uploadedVideos = [];

    for (const file of req.files) {
      const result = await new Promise((resolve, reject) => {
        cloudinary.uploader.upload_stream(
          { resource_type: "video" },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        ).end(file.buffer);
      });

      uploadedVideos.push({
        title: file.originalname,
        url: result.secure_url,
      });
    }

    const newCourse = new Course({
      title: req.body.title,
      description: req.body.description,
      videos: uploadedVideos,
    });

    await newCourse.save();

    res.json({
      message: "Course uploaded successfully ✅",
      data: newCourse,
    });

  } catch (err) {
    console.log("❌ COURSE ERROR:", err);
    res.status(500).json({ error: err.message });
  }
});

/* =========================
   GET ALL COURSES
========================= */
router.get("/", async (req, res) => {
  try {
    const courses = await Course.find().sort({ createdAt: -1 });
    res.json(courses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* =========================
   DELETE COURSE
========================= */
router.delete("/:id", async (req, res) => {
  try {
    await Course.findByIdAndDelete(req.params.id);
    res.json({ message: "Course deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;