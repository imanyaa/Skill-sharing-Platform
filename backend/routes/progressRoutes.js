import express from "express";
import Progress from "../models/Progress.js";

const router = express.Router();

/* =========================
   SAVE / UPDATE PROGRESS
========================= */
router.post("/", async (req, res) => {
  try {
    const { userId, videoId, watchedSeconds, completed } = req.body;

    let progress = await Progress.findOne({ userId, videoId });

    if (progress) {
      progress.watchedSeconds = watchedSeconds;
      progress.completed = completed;
      progress.lastWatched = new Date();
    } else {
      progress = new Progress({
        userId,
        videoId,
        watchedSeconds,
        completed
      });
    }

    await progress.save();

    res.json(progress);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* =========================
   GET USER PROGRESS
========================= */
router.get("/:userId", async (req, res) => {
  try {
    const progress = await Progress.find({
      userId: req.params.userId
    }).populate("videoId");

    res.json(progress);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;