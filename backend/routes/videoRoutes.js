import express from "express";
import upload from "../middleware/uploadVideo.js";
import Video from "../models/Video.js";

const router = express.Router();

/* Upload Video */

router.post("/upload", upload.single("video"), async (req, res) => {

  try {

    const newVideo = new Video({

      title: req.body.title,
      description: req.body.description,
      videoUrl: "uploads/" + req.file.filename

    });

    await newVideo.save();

    res.json(newVideo);

  }

  catch (error) {

    res.status(500).json({ error: error.message });

  }

});

/* Get All Videos */

router.get("/", async (req, res) => {

  try {

    const videos = await Video.find().sort({ createdAt: -1 });

    res.json(videos);

  }

  catch (error) {

    res.status(500).json({ error: error.message });

  }

});

export default router;