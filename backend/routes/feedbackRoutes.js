import express from "express";
const router = express.Router();

import Feedback from "../models/Feedback.js";

/* =========================
   ADD FEEDBACK
========================= */

router.post("/", async (req, res) => {

  try {

    console.log("BODY:", req.body);

    const courseId = req.body.courseId;
    const text = req.body.text;
    const rating = req.body.rating;

    /* CHECK VALUES */

    console.log("COURSE ID:", courseId);
    console.log("TEXT:", text);
    console.log("RATING:", rating);

    /* VALIDATION */

    if (!courseId) {

      return res.status(400).json({
        message: "courseId missing"
      });

    }

    if (!text) {

      return res.status(400).json({
        message: "text missing"
      });

    }

    const feedback = new Feedback({

      courseId: String(courseId),

      text: String(text),

      rating: Number(rating || 5)

    });

    const saved =
      await feedback.save();

    console.log("SAVED:", saved);

    return res.status(201).json(saved);

  } catch (error) {

    console.log(
      "SERVER ERROR:",
      error
    );

    return res.status(500).json({
      message: error.message
    });

  }

});

/* =========================
   GET FEEDBACKS BY COURSE
========================= */

router.get("/:courseId", async (req, res) => {

  try {

    const feedbacks =
      await Feedback.find({
        courseId: req.params.courseId
      }).sort({
        createdAt: -1
      });

    res.json(feedbacks);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: error.message
    });

  }

});

/* =========================
   GET ALL FEEDBACKS
========================= */

router.get("/", async (req, res) => {

  try {

    const feedbacks =
      await Feedback.find()
      .sort({
        createdAt: -1
      });

    res.json(feedbacks);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: error.message
    });

  }

});

export default router;