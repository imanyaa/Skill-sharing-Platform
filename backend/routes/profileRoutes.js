import express from "express";
import Profile from "../models/profile.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {

    const newProfile = new Profile(req.body); // save all fields

    await newProfile.save();

    res.status(201).json({
      message: "Profile saved successfully",
      profile: newProfile
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

export default router;