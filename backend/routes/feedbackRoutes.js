import express from "express";
const router = express.Router();

// Ensure the path and .js extension are correct for your Feedback model
import Feedback from "../models/Feedback.js";

/* =========================
   ADD FEEDBACK
========================= */
router.post("/", async (req, res) => {
  try {
    const { courseId, courseTitle, rating, feedback } = req.body;

    const newFeedback = new Feedback({
      courseId,
      courseTitle,
      rating,
      feedback
    });

    await newFeedback.save();
    res.status(201).json(newFeedback);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* =========================
   GET ALL FEEDBACKS
========================= */
router.get("/", async (req, res) => {
  try {
    const feedbacks = await Feedback.find().sort({ createdAt: -1 });
    res.json(feedbacks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;