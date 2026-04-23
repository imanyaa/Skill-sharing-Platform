import express from "express";
import LiveSession from "../models/LiveSession.js";

const router = express.Router();


// 🔹 GET all sessions
router.get("/", async (req, res) => {
  try {
    const sessions = await LiveSession.find().sort({ createdAt: -1 });
    res.json(sessions);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch sessions" });
  }
});


// 🔹 CREATE new session
router.post("/", async (req, res) => {
  try {
    const { title, zoomLink, description, date, time } = req.body;

    const newSession = new LiveSession({
      title,
      zoomLink,
      description,
      date,
      time
    });

    await newSession.save();

    res.json({ message: "Session created successfully ✅" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to create session ❌" });
  }
});


// 🔹 DELETE session (optional but useful)
router.delete("/:id", async (req, res) => {
  try {
    await LiveSession.findByIdAndDelete(req.params.id);
    res.json({ message: "Session deleted" });
  } catch (err) {
    res.status(500).json({ message: "Delete failed" });
  }
});


// 🔹 UPDATE session status (optional - mark as past)
router.put("/:id", async (req, res) => {
  try {
    const updated = await LiveSession.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: "Update failed" });
  }
});

export default router;