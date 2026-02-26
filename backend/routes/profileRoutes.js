import express from "express";
import Profile from "../models/profile.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { name, phone, role } = req.body;

    const newProfile = new Profile({
      name,
      phone,
      role
    });

    await newProfile.save();

    res.status(201).json({ message: "Profile saved successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

export default router;