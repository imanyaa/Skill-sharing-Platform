import express from "express";
import upload from "../middleware/uploadVideo.js";
import Video from "../models/Video.js"; // ✅ FIXED MODEL
import cloudinary from "../config/cloudinary.js";
import fs from "fs";

const router = express.Router();

/* =========================
   UPLOAD VIDEO
========================= */
router.post("/upload", upload.single("video"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded ❌" });
    }

    const contentTypeFromBody = req.body.contentType;
    const contentType = contentTypeFromBody === "pdf" ? "pdf" : "video";

    console.log("📁 File:", req.file.path);

    // ✅ Upload to Cloudinary
    const result = await cloudinary.uploader.upload(req.file.path, {
      resource_type: "video"
    });

    console.log("☁️ Uploaded:", result.secure_url);

    // ✅ DEBUG (optional)
    console.log("Video model:", Video);

    // ✅ Save to MongoDB
    const newVideo = new Video({
      title: req.body.title || "Untitled",
      description: req.body.description || "",
      videoUrl: result.secure_url,
      contentType
    });

    await newVideo.save();

    console.log("✅ Saved in DB");

    // ✅ Delete local file
    if (fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }

    res.json(newVideo);

  } catch (error) {
    console.error("❌ Upload Error:", error);
    res.status(500).json({ error: error.message });
  }
});

/* =========================
   GET ALL VIDEOS
========================= */
router.get("/", async (req, res) => {
  try {
    const videos = await Video.find().sort({ createdAt: -1 });
    res.json(videos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/* =========================
   DELETE VIDEO
========================= */
router.delete("/:id", async (req, res) => {
  try {
    await Video.findByIdAndDelete(req.params.id);
    res.json({ message: "Video deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;